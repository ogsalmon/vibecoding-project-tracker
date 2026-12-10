# Flowstate — Design

**Status:** Milestone 3 design system complete.

**Owner:** Olivia Dölling

---

## 1. Mood / vibe

Flowstate feels like a magical operating system for creative developers, where gothic editorial typography and celestial geometry frame a crisp 1990s desktop.

Visual references from the supplied mood board:

- **Magic editorial poster.** Lilac typography, orbital diagrams, and thin geometric frames inform the masthead.
- **Pixel witch desktop.** Square window frames, celestial ornaments, and pixel art inform the panel chrome.
- **Green CRT editorial grid.** Phosphor lime and monospaced readouts inform primary actions and task metadata.

Anti-references include rounded SaaS cards, glassmorphism, and gradient-heavy dashboards.

## 2. Color palette

Use these Tailwind tokens for the dark interface, such as `bg-surface-page` and `border-due-warning`.

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#DFC7EB` | Flowstate wordmark and editorial accents |
| `action-primary` | `#C5F58B` | Primary button fills and keyboard focus outlines |
| `brand-accent` | `#A891CE` | Links, secondary control outlines, and hover accents |
| `surface-page` | `#0D0B13` | Desktop background and text on lime buttons |
| `surface-card` | `#191523` | Task cards and panel interiors |
| `surface-elevated` | `#282136` | Window title bars and dialogs |
| `text-primary` | `#F3EDF7` | Task titles, body text, and labels |
| `text-muted` | `#B5A9C6` | Captions, dates, and counts |
| `border-frame` | `#665675` | Decorative panel frames and dividers |

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `type-feature` | `#C5F58B` | Feature label, sparkles icon, and accent stripe |
| `type-bug` | `#F59ACB` | Bug label, bug icon, and accent stripe |

The starter keys `feature` and `bug` remain aliases for `type-feature` and `type-bug`.

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#91D5D0` | Calm label and clock icon for dates more than 2 days out |
| `due-warning` | `#F5CE80` | Due soon label and alert icon for dates less than 24 hours away |
| `due-overdue` | `#FF879C` | Overdue label and alert octagon icon for past-due tasks |
| `due-neutral` | `#A5A0B1` | Done label and check icon, overriding date tint |

Use standard date styling between the calm and warning thresholds. Tasks without a due date have no due-date tint.

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Display and branding (`font-display`) | Cinzel | Gives the wordmark and display headings an engraved editorial character. |
| Body (`font-sans`) | Space Grotesk | Keeps task titles, form labels, and descriptions readable. |
| Monospace (`font-mono`) | IBM Plex Mono | Gives dates, badges, and code a terminal rhythm. |
| Optional decoration (`font-pixel`) | VT323 | Adds a pixel-terminal accent to decorative graphics. |

- Page title: 24 px / semibold
- Section headers: 16 px / semibold
- Card titles: 14 px / medium
- Body: 14 px / regular with 1.5 line height
- Captions: 12 px / regular muted

## 4. Component principles

- **Board:** Put the Anchor Board above four equal-width Kanban columns titled **To Do**, **In Progress**, **Review**, and **Done**, in that order.
- **Anchor Board:** Group Presentation, Demo, Report, and Documentation in one outlined retro window with a title bar.
- **Cards:** Use square corners, thin outlines, 16 px padding, and a type label with an icon and accent stripe. Put the task title first, with assignee and due date below.
- **Buttons:** Use a solid lime fill with dark text for primary actions and an outlined treatment for secondary actions.
- **Modal:** Use a centered, square-cornered window with an elevated title bar, a hard offset shadow, and an opaque surface. Keep keyboard focus inside while open and return it to the trigger on close.
- **Empty states:** Use a dashed frame, readable muted text, and a clear next action where applicable.
- **Drag affordance (if used):** Keep a labeled status control available for keyboard and pointer users.
- **Decoration:** Keep moons, occult geometry, subtle dithering, and static CRT details in gutters, frames, or standalone artwork. Keep task content and controls on clean, solid surfaces.

Use visible text and icons for task types and due-date states. Use a 2 px lime `focus-visible` outline with a dark gap around lime-filled controls. Treat the frame color as decorative and use the secondary accent where a control boundary must be visible. Pair normal text with backgrounds at 4.5:1 or higher, and keep essential control outlines and state indicators at 3:1 or higher. Disable the toast fade when `prefers-reduced-motion` is set. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## 5. Voice / microcopy

Use familiar action labels and give confirmations a light touch of magic.

| Where | Text |
|---|---|
| Board greeting | Welcome back, creator. |
| Add button | + Add task |
| Empty column | Every creation starts with an idea. |
| Save button | Save task |
| Save toast | Spell saved. |
| Copy button | Copy as Prompt Context |
| Copy toast | Magic copied to clipboard. |
| Confirm-delete | Delete this task? This action is permanent. |
| Handoff toast (M7 `task-owner`) | New familiar assigned. |
| Task moved to Done | Another spell complete. |
| Optional decorative desktop motto | Focus. Plan. Manifest. Repeat. |

## 6. Logo / wordmark

- **Product name:** Flowstate
- **Tagline:** From first prompt to final product.
- **Wordmark style:** Set Flowstate in semibold Cinzel using `brand-primary`, with an optional four-point star beside it.

## 7. Out of scope (this hackathon)

- Theme switching and additional themes.
- Motion beyond an optional toast fade of up to 200 ms.
- Custom icon sets. Use Lucide for functional icons and reserve pixel art for decoration.

---

*DESIGN.md version: Flowstate Milestone 3*
