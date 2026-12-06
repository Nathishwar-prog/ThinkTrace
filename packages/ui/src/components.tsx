"use client";
import * as React from "react";
import {
  Slot,
  Dialog as D,
  DropdownMenu as M,
  Tooltip as T,
  Accordion as A,
  Tabs as TabsPrimitive,
  Switch as S,
  Checkbox as C,
  RadioGroup as R,
  Slider as Sl,
  AlertDialog as AD,
} from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Eye, EyeOff, X, Check } from "lucide-react";
export { Command } from "cmdk";
import { Drawer as DrawerPrimitive } from "vaul";
export { Toaster, toast } from "sonner";
export function cn(...values: ClassValue[]) {
  return twMerge(clsx(values));
}
const button = cva("button", {
  variants: {
    variant: {
      default: "primary",
      secondary: "secondary",
      ghost: "ghost",
      destructive: "destructive",
    },
    size: { default: "", sm: "small", icon: "icon-button" },
  },
  defaultVariants: { variant: "default", size: "default" },
});
export function Button({
  asChild,
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof button> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      className={cn(button({ variant, size }), className)}
      {...props}
    />
  );
}
export function Input(props: React.ComponentProps<"input">) {
  return <input {...props} className={cn("input", props.className)} />;
}
export function Textarea(props: React.ComponentProps<"textarea">) {
  return <textarea {...props} className={cn("input", props.className)} />;
}
export function Select(props: React.ComponentProps<"select">) {
  return <select {...props} className={cn("input", props.className)} />;
}
export function PasswordInput(props: React.ComponentProps<"input">) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="password">
      <Input {...props} type={show ? "text" : "password"} />
      <button
        type="button"
        aria-label={show ? "Hide password" : "Show password"}
        onClick={() => setShow(!show)}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
export function Field({
  label,
  error,
  children,
  htmlFor,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  htmlFor: string;
}) {
  return (
    <div className="field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
export function Card(props: React.ComponentProps<"section">) {
  return <section {...props} className={cn("card", props.className)} />;
}
export function Badge(props: React.ComponentProps<"span">) {
  return <span {...props} className={cn("badge", props.className)} />;
}
export function Avatar({ name }: { name: string }) {
  return (
    <span className="avatar" aria-label={name}>
      {name
        .split(" ")
        .map((v) => v[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()}
    </span>
  );
}
export function Progress({
  value,
  label = "Progress",
}: {
  value: number;
  label?: string;
}) {
  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("skeleton", className)} />;
}
export function Separator() {
  return <hr className="separator" />;
}
export function Alert({ children }: { children: React.ReactNode }) {
  return (
    <div role="status" className="alert">
      {children}
    </div>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
export function ErrorState({ retry }: { retry: () => void }) {
  return (
    <Card>
      <h1>We couldn’t load this page</h1>
      <p>Please try again. Your saved work is safe.</p>
      <Button onClick={retry}>Try again</Button>
    </Card>
  );
}
export function LoadingState() {
  return (
    <div aria-label="Loading" role="status">
      <Skeleton />
      <Skeleton />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </header>
  );
}
export function SectionHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="section-header">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}
export function StatusIndicator({ children }: { children: React.ReactNode }) {
  return (
    <span className="status">
      <span aria-hidden="true">●</span> {children}
    </span>
  );
}
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <T.Provider delayDuration={200}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <T.Content className="tooltip" sideOffset={8}>
            {label}
          </T.Content>
        </T.Portal>
      </T.Root>
    </T.Provider>
  );
}
export function Dialog({
  title,
  description,
  trigger,
  children,
  open,
  onOpenChange,
}: {
  title: string;
  description?: string;
  trigger?: React.ReactNode;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <D.Trigger asChild>{trigger}</D.Trigger>}
      <D.Portal>
        <D.Overlay className="overlay" />
        <D.Content className="dialog">
          <D.Title>{title}</D.Title>
          <D.Description>{description || "ThinkTrace workspace"}</D.Description>
          {children}
          <D.Close className="dialog-close" aria-label="Close dialog">
            <X size={20} />
          </D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
export function Sheet({
  title,
  trigger,
  children,
}: {
  title: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <D.Root open={open} onOpenChange={setOpen}>
      <D.Trigger asChild>{trigger}</D.Trigger>
      <D.Portal>
        <D.Overlay className="overlay" />
        <D.Content
          className="sheet"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) setOpen(false);
          }}
        >
          <D.Title>{title}</D.Title>
          <D.Description className="sr-only">Navigation menu</D.Description>
          {children}
          <D.Close className="dialog-close" aria-label="Close navigation">
            <X />
          </D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
export function DropdownMenu({
  trigger,
  items,
}: {
  trigger: React.ReactNode;
  items: { label: string; onSelect: () => void }[];
}) {
  return (
    <M.Root>
      <M.Trigger asChild>{trigger}</M.Trigger>
      <M.Portal>
        <M.Content className="dropdown" sideOffset={8}>
          {items.map((i) => (
            <M.Item key={i.label} onSelect={i.onSelect}>
              {i.label}
            </M.Item>
          ))}
        </M.Content>
      </M.Portal>
    </M.Root>
  );
}
export function AlertDialog({
  title,
  description,
  trigger,
  onConfirm,
  confirmLabel = "Confirm",
}: {
  title: string;
  description: string;
  trigger: React.ReactNode;
  onConfirm: () => void;
  confirmLabel?: string;
}) {
  return (
    <AD.Root>
      <AD.Trigger asChild>{trigger}</AD.Trigger>
      <AD.Portal>
        <AD.Overlay className="overlay" />
        <AD.Content className="dialog">
          <AD.Title>{title}</AD.Title>
          <AD.Description>{description}</AD.Description>
          <div className="dialog-actions">
            <AD.Cancel asChild>
              <Button variant="secondary">Cancel</Button>
            </AD.Cancel>
            <AD.Action asChild>
              <Button onClick={onConfirm}>{confirmLabel}</Button>
            </AD.Action>
          </div>
        </AD.Content>
      </AD.Portal>
    </AD.Root>
  );
}
export function Drawer({
  title,
  description,
  trigger,
  children,
}: {
  title: string;
  description: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <DrawerPrimitive.Root>
      <DrawerPrimitive.Trigger asChild>{trigger}</DrawerPrimitive.Trigger>
      <DrawerPrimitive.Portal>
        <DrawerPrimitive.Overlay className="overlay" />
        <DrawerPrimitive.Content className="bottom-drawer">
          <div className="drawer-handle" aria-hidden="true" />
          <DrawerPrimitive.Title>{title}</DrawerPrimitive.Title>
          <DrawerPrimitive.Description>
            {description}
          </DrawerPrimitive.Description>
          {children}
          <DrawerPrimitive.Close asChild>
            <Button variant="secondary">Close</Button>
          </DrawerPrimitive.Close>
        </DrawerPrimitive.Content>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.Root>
  );
}

export const Tabs = {
  Root: TabsPrimitive.Root,
  List: (props: React.ComponentProps<typeof TabsPrimitive.List>) => (
    <TabsPrimitive.List
      {...props}
      className={cn("tabs-list", props.className)}
    />
  ),
  Trigger: (props: React.ComponentProps<typeof TabsPrimitive.Trigger>) => (
    <TabsPrimitive.Trigger
      {...props}
      className={cn("tabs-trigger", props.className)}
    />
  ),
  Content: (props: React.ComponentProps<typeof TabsPrimitive.Content>) => (
    <TabsPrimitive.Content
      {...props}
      className={cn("tabs-content", props.className)}
    />
  ),
};
export function Checkbox(props: React.ComponentProps<typeof C.Root>) {
  return (
    <C.Root {...props} className="checkbox">
      <C.Indicator>
        <Check size={14} />
      </C.Indicator>
    </C.Root>
  );
}
export function Switch(props: React.ComponentProps<typeof S.Root>) {
  return (
    <S.Root {...props} className="switch">
      <S.Thumb />
    </S.Root>
  );
}
export const RadioGroup = {
  Root: (props: React.ComponentProps<typeof R.Root>) => (
    <R.Root {...props} className={cn("radio-group", props.className)} />
  ),
  Item: (props: React.ComponentProps<typeof R.Item>) => (
    <R.Item {...props} className={cn("radio-item", props.className)}>
      <R.Indicator className="radio-indicator" />
    </R.Item>
  ),
};
export function Slider({
  label,
  ...props
}: React.ComponentProps<typeof Sl.Root> & { label: string }) {
  const values = props.value ?? props.defaultValue ?? [0];
  return (
    <Sl.Root {...props} className={cn("slider", props.className)}>
      <Sl.Track className="slider-track">
        <Sl.Range className="slider-range" />
      </Sl.Track>
      {values.map((_, i) => (
        <Sl.Thumb
          key={i}
          className="slider-thumb"
          aria-label={values.length > 1 ? `${label} ${i + 1}` : label}
        />
      ))}
    </Sl.Root>
  );
}

export function Accordion({
  items,
}: {
  items: { id: string; title: React.ReactNode; content: React.ReactNode }[];
}) {
  return (
    <A.Root type="multiple" defaultValue={items.map((i) => i.id)}>
      {items.map((i) => (
        <A.Item className="accordion" key={i.id} value={i.id}>
          <A.Header>
            <A.Trigger>
              {i.title}
              <span aria-hidden="true">⌄</span>
            </A.Trigger>
          </A.Header>
          <A.Content>{i.content}</A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
export function Table(props: React.ComponentProps<"table">) {
  return (
    <div className="table-scroll">
      <table {...props} />
    </div>
  );
}
export function Pagination({
  page,
  total,
  base,
}: {
  page: number;
  total: number;
  base: string;
}) {
  return (
    <nav aria-label="Pagination" className="pagination">
      {page > 1 && <a href={`${base}&page=${page - 1}`}>Previous</a>}
      <span>
        Page {page} of {Math.max(1, Math.ceil(total / 20))}
      </span>
      {page * 20 < total && <a href={`${base}&page=${page + 1}`}>Next</a>}
    </nav>
  );
}
export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      Workspace <span aria-hidden="true">/</span> <strong>{current}</strong>
    </nav>
  );
}
