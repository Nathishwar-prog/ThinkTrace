"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Route,
  BookOpen,
  Settings,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Menu,
  Shield,
  ArrowUpRight,
} from "lucide-react";
import {
  Avatar,
  Breadcrumb,
  Button,
  Dialog,
  DropdownMenu,
  Input,
  Sheet,
  Tooltip,
  toast,
} from "@thinktrace/ui";
import { useTheme } from "next-themes";
import { Brand } from "./brand";
import { ThemeToggle } from "./providers";
import { authClient } from "@/lib/auth-client";
import { upcoming } from "@/lib/navigation";
import { mutate } from "@/lib/client-api";
import { MotionConfig } from "motion/react";
type Prefs = {
  theme: "LIGHT" | "DARK" | "SYSTEM";
  reducedMotionPreference: "SYSTEM" | "REDUCED";
  sidebarCollapsed: boolean;
  emailLearningUpdates: boolean;
};
export function AppShell({
  children,
  name,
  role,
  preferences,
  modules,
}: {
  children: React.ReactNode;
  name: string;
  role?: string | null;
  preferences: Prefs;
  modules: { title: string; slug: string }[];
}) {
  const path = usePathname();
  const router = useRouter();
  const { setTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(preferences.sidebarCollapsed);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [contentResults, setContentResults] = useState<
    { id: string; title: string; path: string; kind: string }[]
  >([]);
  const [searchStatus, setSearchStatus] = useState("");
  useEffect(() => {
    if (!open || !search.trim()) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setSearchStatus("Searching…");
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(search)}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error();
        const result = await response.json();
        setContentResults(result.data);
        setSearchStatus(result.data.length ? "" : "No content matches.");
      } catch {
        if (!controller.signal.aborted)
          setSearchStatus("Content search unavailable. Try again.");
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, open]);
  useEffect(() => {
    setTheme(preferences.theme.toLowerCase());
    document.documentElement.dataset.reducedMotion = String(
      preferences.reducedMotionPreference === "REDUCED",
    );
    return () => {
      delete document.documentElement.dataset.reducedMotion;
    };
  }, [preferences.theme, preferences.reducedMotionPreference, setTheme]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const navigation = [
    { href: "/dashboard", title: "Dashboard", Icon: LayoutDashboard },
    { href: "/roadmap", title: "Roadmap", Icon: Route },
    { href: "/learn", title: "Courses", Icon: BookOpen },
    { href: "/docs", title: "Documentation", Icon: BookOpen },
    { href: "/bookmarks", title: "Bookmarks", Icon: BookOpen },
    { href: "/notes", title: "Notes", Icon: BookOpen },
    { href: "/profile", title: "Profile", Icon: User },
    { href: "/settings", title: "Settings", Icon: Settings },
    ...(role === "admin"
      ? [{ href: "/admin", title: "Administration", Icon: Shield }]
      : []),
  ];
  const nav = (
    <nav className="app-nav" aria-label="Workspace navigation">
      <p className="nav-group-label">WORKSPACE</p>
      {navigation.map(({ href, title, Icon }) => (
        <Tooltip key={href} label={title}>
          <Link
            href={href}
            className={path === href ? "active" : ""}
            aria-current={path === href ? "page" : undefined}
          >
            <Icon size={18} />
            <span className="nav-label">{title}</span>
          </Link>
        </Tooltip>
      ))}
      {["LEARN", "PRACTICE", "DEVELOP", "PERSONAL"].map((group) => (
        <div key={group}>
          <p className="nav-group-label">{group} · UPCOMING</p>
          {upcoming
            .filter((v) => v.group === group && v.phase !== 2)
            .map((item) => (
              <Tooltip key={item.path} label={`${item.title} · Upcoming`}>
                <Link
                  className={path === `/${item.path}` ? "active" : ""}
                  href={`/${item.path}`}
                >
                  <BookOpen size={16} />
                  <span className="nav-label">{item.title}</span>
                </Link>
              </Tooltip>
            ))}
        </div>
      ))}
    </nav>
  );
  async function toggle() {
    const next = !collapsed;
    setCollapsed(next);
    try {
      await mutate("/api/me/preferences", {
        ...preferences,
        sidebarCollapsed: next,
      });
    } catch {
      setCollapsed(!next);
      toast.error("Could not save sidebar preference.");
    }
  }
  async function signOut() {
    const result = await authClient.signOut();
    if (result.error) toast.error("Could not sign out. Try again.");
    else {
      router.push("/sign-in");
      router.refresh();
    }
  }
  const searchItems = [
    ...navigation.map((v) => ({ title: v.title, href: v.href })),
    ...modules.map((m) => ({ title: m.title, href: "/roadmap" })),
  ].filter((v) => v.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <MotionConfig
      reducedMotion={
        preferences.reducedMotionPreference === "REDUCED" ? "always" : "user"
      }
    >
      <div className="app-shell">
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
          <Brand />
          <Button
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            variant="ghost"
            size="icon"
            onClick={toggle}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </Button>
          {nav}
        </aside>
        <div className="app-main">
          <header className="app-topbar">
            <div className="mobile-only">
              <Sheet
                title="ThinkTrace workspace"
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open workspace navigation"
                  >
                    <Menu size={20} />
                  </Button>
                }
              >
                {nav}
              </Sheet>
            </div>
            <Breadcrumb
              current={
                path.split("/").filter(Boolean).join(" / ") || "Dashboard"
              }
            />
            <div className="topbar-actions">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setOpen(true)}
                aria-label="Search navigation and curriculum"
              >
                <Search size={15} />
                <span className="topbar-search-label">Search workspace</span>
                <span className="mono">⌘ K</span>
              </Button>
              <ThemeToggle
                onChange={async (theme) => {
                  try {
                    await mutate("/api/me/preferences", {
                      ...preferences,
                      theme: theme.toUpperCase(),
                      sidebarCollapsed: collapsed,
                    });
                    router.refresh();
                  } catch {
                    toast.error("Could not save theme preference.");
                  }
                }}
              />
              <DropdownMenu
                trigger={
                  <button
                    aria-label="Account menu"
                    className="button ghost icon-button"
                  >
                    <Avatar name={name} />
                  </button>
                }
                items={[
                  { label: "Profile", onSelect: () => router.push("/profile") },
                  {
                    label: "Settings",
                    onSelect: () => router.push("/settings"),
                  },
                  {
                    label: "Appearance",
                    onSelect: () => router.push("/settings#appearance"),
                  },
                  { label: "Sign out", onSelect: signOut },
                ]}
              />
            </div>
          </header>
          <main id="main" className="workspace">
            {children}
          </main>
        </div>
      </div>
      <Dialog
        title="Find your next destination"
        description="Search published lessons, documentation, pages and curriculum."
        open={open}
        onOpenChange={setOpen}
      >
        <Input
          autoFocus
          aria-label="Search workspace"
          placeholder="Search pages or modules…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div
          className="search-results"
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            const links = Array.from(e.currentTarget.querySelectorAll("a"));
            const at = links.indexOf(
              document.activeElement as HTMLAnchorElement,
            );
            const next =
              links[
                (at + (e.key === "ArrowDown" ? 1 : -1) + links.length) %
                  links.length
              ];
            if (next) {
              e.preventDefault();
              next.focus();
            }
          }}
        >
          {search.trim() &&
            contentResults.map((r) => (
              <Link key={r.id} href={r.path} onClick={() => setOpen(false)}>
                <small>{r.kind} · </small>
                {r.title}
              </Link>
            ))}
          <p role="status">{search.trim() ? searchStatus : ""}</p>
          {searchItems.length ? (
            searchItems.map((item) => (
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                key={item.title}
              >
                {item.title}{" "}
                <ArrowUpRight size={13} style={{ display: "inline" }} />
              </Link>
            ))
          ) : (
            <p>No results found.</p>
          )}
        </div>
      </Dialog>
    </MotionConfig>
  );
}
