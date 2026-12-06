# Design system

Semantic CSS variables in `apps/web/app/globals.css` are the source of truth for background, foreground, surfaces, borders, input, primary, destructive, success, warning, information, sidebar and chart colors. Light uses slate/white surfaces and indigo accents. Dark uses charcoal/slate surfaces and a lighter indigo foreground. Secondary text was adjusted for contrast. Color is supplemented by text, borders and labels.

Geist Sans and JetBrains Mono are self-hosted variable fonts with OFL licenses included. The custom SVG mark follows a connected execution path; `Brand` is the wordmark and `/icon.svg` is the favicon. Spacing follows a 4px base, 8–12px cards, 64px app header and 256/76px sidebar. Layouts adapt at 1050px and 700px with mobile drawers and single-column forms.

`@thinktrace/ui` provides Shadcn-style, Radix-backed primitives: Button with CVA variants and Slot, Input, PasswordInput, Textarea, native Select, Checkbox, Switch, RadioGroup, Slider, Tabs, Card, Badge, Avatar, Tooltip, DropdownMenu, Dialog, AlertDialog, Sheet, Drawer, Command, Table, Pagination, Progress, Skeleton, Separator, Alert, Field, EmptyState, ErrorState, LoadingState, PageHeader, SectionHeader, StatusIndicator and Breadcrumb. Complex behavior uses Radix focus management and keyboard primitives; native selects remain accessible on mobile. App-level components compose these for curriculum cards, skill indicators, language selection, upcoming pages, sidebar and navigation search.

Buttons include hover/press/focus/disabled states. Forms prevent duplicate submissions and provide error/success feedback. Dialogs have titles and descriptions. Every page exposes a main landmark and skip link. Inline prose links are underlined. No animation is required to understand state.

Motion handles onboarding and binary-search transitions. CSS handles short sidebar, button and progress transitions. System reduced motion and saved reduced-motion preferences suppress animation. The demo pauses advancement when offscreen. A play action is always explicit, never autoplay on initial load.

See `docs/artifacts` for desktop/mobile, light/dark and authenticated screenshots. Automated axe checks supplement, but do not replace, keyboard review or a professional accessibility audit.

## Phase 2 extension

Phase 2 adds a responsive reading workspace, semantic educational panels, line-numbered dual-theme code, quiz feedback, accessible deterministic diagrams, focus mode and reading navigation. Wide layouts use three columns; narrower screens expose navigation sheets. Lesson prose has a bounded reading width and code scrolls within its panel.
