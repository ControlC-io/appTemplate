# Baatz Theme

This template uses **Tailwind CSS with class based dark mode**. All colors, type sizes, and touch target sizes live in `tailwind.config.js`. Change a token once there (and keep `admin_frontend` in sync), and every class that uses it updates.

`darkMode: "class"` is required so the workshop toggle can override the OS preference on a shared atelier screen.

---

## How Dark Mode Works

Dark mode is toggled by adding or removing the `dark` class on the `<html>` element. `ThemeProvider` persists the choice to `localStorage` and also writes CSS custom properties on `<html>` for non Tailwind consumers (inline styles, canvas, SVG).

```tsx
document.documentElement.classList.add("dark");
document.documentElement.classList.remove("dark");
```

Use the `dark:` prefix for the dark token of the same role:

```tsx
<div className="bg-surface dark:bg-surface-dark text-textPrimary dark:text-textPrimary-dark">
```

---

## Color Token Reference

Values come from the Atelier Baatz visual reference (Baatz blue `#0057A4`, Baatz gold `#F2A600`, workshop neutrals). Dark variants are **not** a simple invert: brand fills stay navy for contrast, while text and link accents lighten.

### Brand

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `primary` / `primary-dark` | `#0057A4` | `#A8CDEC` | Filled buttons keep `bg-primary` in both themes. Links and icons on a dark surface use `text-primary dark:text-primary-dark`. |
| `primary-hover` / `primary-hover-dark` | `#00457F` | `#3D8FD6` | Pressed or hover brand |
| `primary-muted` / `primary-muted-dark` | `#DCEBF8` | `#073562` | Soft brand wash, selected rows |
| `secondary` / `secondary-dark` | `#F2A600` | `#E0C388` | Gold accent (highlights, badges, secondary actions) |
| `secondary-hover` / `secondary-hover-dark` | `#D98200` | `#F2A600` | Gold hover |
| `secondary-muted` / `secondary-muted-dark` | `#FFF4DC` | `#241800` | Soft gold wash |

`bg-primary` stays `#0057A4` in dark mode on purpose so workshop buttons keep a solid Baatz blue fill with white label text. Do not swap fills to `primary-dark` (that token is for text on a dark background).

### Backgrounds

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `background` / `background-dark` | `#F7F9FA` | `#0F1720` | Page background |
| `surface` / `surface-dark` | `#FFFFFF` | `#1F2A35` | Cards, panels, modals, dropdowns |
| `navbar` / `navbar-dark` | `#0057A4` | `#0F1720` | Navbar background |

### Borders

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `border` / `border-dark` | `#D5DBE0` | `#3A4855` | Element borders |
| `navbar-border-dark` | — | `#00457F` | Navbar bottom separator in dark mode |

### Text

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `textPrimary` / `textPrimary-dark` | `#0F1720` | `#F7F9FA` | Headings, body |
| `textSecondary` / `textSecondary-dark` | `#55636F` | `#8A97A2` | Labels, captions, placeholders |

### Icon Surfaces

| Token | Dark value | Usage |
|-------|-----------|-------|
| `icon-dark` | `#3A4855` | Icon box background in dark mode |

### Contrast Tokens

Used on brand fills so label text stays readable (gold needs dark ink, not white):

| Token | Value | Usage |
|-------|-------|-------|
| `primary-on-light` / `primary-on-dark` | `#FFFFFF` | Text on `bg-primary` |
| `secondary-on-light` / `secondary-on-dark` | `#241800` | Text on `bg-secondary` |

### Status Colors

| State | Light text | Light bg | Dark text | Dark bg |
|-------|-----------|----------|-----------|---------|
| Success | `#1B8A4B` | `#E6F4EB` | `#4ADE80` | `rgba(27,138,75,0.22)` |
| Error | `#C3352B` | `#FBE9E7` | `#F28B82` | `rgba(195,53,43,0.22)` |
| Warning | `#B87700` | `#FFF4DC` | `#E0C388` | `rgba(242,166,0,0.18)` |

---

## Typography

Font stack (loaded from Google Fonts in `index.html`):

- Body / UI: **Barlow** (`font-sans`)
- Display / wordmark: **Barlow Condensed** (`font-display`)

| Role | Tailwind classes |
|------|-----------------|
| Display / wordmark | `font-display text-display` (44px, tight leading, 700) |
| Page heading | `text-2xl font-bold` (30px) |
| Section heading | `text-lg font-semibold` (22px) |
| Body text | `text-base` (18px) |
| Secondary / caption | `text-sm text-textSecondary dark:text-textSecondary-dark` (15px) |
| Overline label | `text-sm tracking-widest uppercase font-semibold` |

Default `text-sm` and `text-base` are raised versus Tailwind defaults so copy stays readable at arm length on a workshop terminal.

---

## Touch targets

Workshop screens need large hit areas. Use these instead of `h-10` / `py-2` for primary controls:

| Token | Size | Usage |
|-------|------|-------|
| `min-h-touch` | 64px | Default control height (most common in the reference) |
| `min-h-touch-lg` | 72px | Primary actions, search field |
| `min-h-touch-xl` | 80px | Badge / kiosk style CTA |
| `p-touch` / `py-touch-y` | 20px / 16px | Control padding |

---

## Shape

- Default radius: `rounded-lg` = 10px
- Larger panels: `rounded-xl` = 14px
- Pills / avatars: `rounded-full`
- Focus ring: `focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark`

---

## How to Change Colors

1. Edit `main_frontend/tailwind.config.js`
2. Copy the same token values to `admin_frontend/tailwind.config.js`
3. Update the matching CSS variables in both `ThemeProvider.tsx` files

Do not put raw hex in components (`bg-[#0057A4]`). Use tokens.

---

## Component patterns (for the next step)

This template does **not** have `src/components/ui/` yet. Screens still inline Tailwind on forms and cards. After token validation, adapt those existing components in place. Suggested patterns:

### Button — Filled
```tsx
<button className="min-h-touch bg-primary text-primary-on-light dark:text-primary-on-dark rounded-lg font-semibold px-touch py-touch-y hover:bg-primary-hover transition-colors">
  Action
</button>
```

### Button — Gold
```tsx
<button className="min-h-touch bg-secondary text-secondary-on-light dark:text-secondary-on-dark rounded-lg font-semibold px-touch py-touch-y hover:bg-secondary-hover transition-colors">
  Action
</button>
```

### Text Input
```tsx
<input className="w-full min-h-touch px-touch py-touch-y bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-base text-textPrimary dark:text-textPrimary-dark focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark" />
```

### Card / Panel
```tsx
<div className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-xl shadow-sm p-6">
  {/* content */}
</div>
```

### Status Badge
```tsx
<span className="px-3 py-1 rounded-full text-sm font-semibold bg-status-success-bg text-status-success dark:bg-status-success-bg-dark dark:text-status-success-dark">
  Active
</span>
```
