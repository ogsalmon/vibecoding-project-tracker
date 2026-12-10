# Flowstate — Design

**Status:** Final gothic botanical design.

**Owner:** Olivia Dölling

---

## 1. Mood / vibe

Flowstate feels like a nocturnal greenhouse inside a 1990s desktop. Moonlit typography and botanical pixel art frame a practical project organizer.

Visual references from the supplied mood board:

- **Magic editorial poster.** Lilac typography, orbital diagrams, and thin geometric frames inform the masthead.
- **Pixel witch desktop.** Square window frames, celestial ornaments, and pixel art inform the panel chrome.
- **Botanical pixel-art references.** Fine leaf veins, variegation, and distinct silhouettes inform the plant artwork. The interface uses muted greens and dark, cool pots.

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
| `type-feature` | `#BFE7C6` | Feature label, sparkle icon, and accent stripe |
| `type-bug` | `#F3A2C8` | Bug label, bug icon, and accent stripe |

The starter keys `feature` and `bug` remain aliases for `type-feature` and `type-bug`.

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#8ED8D1` | Calm deadline and clock icon with at least 24 hours remaining |
| `due-warning` | `#F2D28B` | Deadline label and alert icon with less than 24 hours remaining |
| `due-overdue` | `#FF8EA3` | Overdue label and alert octagon after the deadline |
| `due-neutral` | `#9FA3B2` | Done label and check icon, overriding date tint |

Date-only deadlines expire at the end of the selected day in the user's local timezone. Keep background tints subtle. Tasks without a due date have no due-date tint.

### Botanical artwork

| Token | Hex |
|---|---|
| `botanical-shadow` | `#203D39` |
| `botanical-deep` | `#365F56` |
| `botanical-sage` | `#598C7C` |
| `botanical-mint` | `#87B6A1` |
| `botanical-highlight` | `#BDD9C9` |

Use 96 × 96 raster sprites with species-specific silhouettes, crisp shading, and charcoal or muted lavender pots. Suspend trailing plants from frame rails and set upright pots onto window ledges. Keep artwork outside the controls and text.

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

- **Board:** Give the Kanban the strongest title bar and keep its four desktop columns in order: **To Do**, **In Progress**, **Review**, and **Done**.
- **Greenhouse and Herbarium:** Keep the vertical Greenhouse to the left of the Kanban on wide desktops and above it at narrower widths. Place both below the Anchor Board. Use a fixed-size plant display above the species, growth stage, completion, and controls. Open the Herbarium on demand and show mature species previews with a labeled selection state.
- **Anchor Board:** Keep Presentation, Demo, Report, and Documentation in a quiet utility window above the Kanban.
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
| Copy button | Copy Context |
| Copy toast | Context copied to clipboard. |
| Confirm-delete | Delete this task? This action is permanent. |
| Handoff toast (M7 `task-owner`) | Task handed off to {name}. |
| Task moved to Done | Another spell complete. |
| Optional decorative desktop motto | Focus. Plan. Manifest. Repeat. |

## 6. Logo / wordmark

- **Product name:** Flowstate
- **Tagline:** From first prompt to final product.
- **Wordmark style:** Set FLOWSTATE in semibold Cinzel using `brand-primary`. Use the moonlight crescent and mint leaf mark in the toolbar and favicon.

## 7. Out of scope (this hackathon)

- Theme switching and additional themes.
- Decorative motion beyond brief growth and toast transitions. Respect reduced-motion preferences.
- Custom icon sets. Use Lucide for functional icons and reserve pixel art for decoration.

---

*DESIGN.md version: Flowstate final botanical refinement*
