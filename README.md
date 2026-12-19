# Reaxify

Polymorphic React 19 components styled with Tailwind CSS v4, plus hooks and helpers.

[![npm](https://img.shields.io/npm/v/reaxify)](https://www.npmjs.com/package/reaxify)

**Documentation and live examples: [reaxify.vercel.app](https://reaxify.vercel.app/)**

## Table of contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Setup](#setup)
- [Quick start](#quick-start)
- [Entry points](#entry-points)
- [Components](#components)
- [Common patterns](#common-patterns)
- [Theming](#theming)
- [Hooks](#hooks)
- [Helpers](#helpers)
- [Development](#development)

## Requirements

| Dependency   | Version | Notes                                         |
| ------------ | ------- | --------------------------------------------- |
| React        | `>=19`  | `react` and `react-dom`                       |
| Tailwind CSS | `v4`    | Required. Components ship as class names only |

## Installation

```bash
npm install reaxify
```

## Setup

Reaxify components use Tailwind utility classes, but the package does **not** ship compiled Tailwind CSS. Your app's Tailwind build must scan the package and define the color tokens it uses. Without these two steps the components render unstyled.

Add this to your main CSS file (the one that imports Tailwind):

```css
@import "tailwindcss";

/* 1. Let Tailwind generate the classes used inside Reaxify.
   The path is relative to this CSS file. */
@source "../node_modules/reaxify/dist";

/* 2. Define the theme tokens Reaxify relies on. Change the values freely. */
@theme {
  --color-primary: #0f3b99;
  --color-secondary: #4b5563;
  --color-success: #15803d;
  --color-info: #0284c7;
  --color-warning: #ea580c;
  --color-danger: #b91c1c;

  --color-light-primary: color-mix(in srgb, var(--color-primary), white 90%);
  --color-light-secondary: color-mix(
    in srgb,
    var(--color-secondary),
    white 90%
  );
  --color-light-success: color-mix(in srgb, var(--color-success), white 90%);
  --color-light-info: color-mix(in srgb, var(--color-info), white 90%);
  --color-light-warning: color-mix(in srgb, var(--color-warning), white 90%);
  --color-light-danger: color-mix(in srgb, var(--color-danger), white 90%);

  --color-dark-primary: color-mix(in srgb, var(--color-primary), black 40%);
  --color-dark-secondary: color-mix(in srgb, var(--color-secondary), black 40%);
  --color-dark-success: color-mix(in srgb, var(--color-success), black 40%);
  --color-dark-info: color-mix(in srgb, var(--color-info), black 40%);
  --color-dark-warning: color-mix(in srgb, var(--color-warning), black 40%);
  --color-dark-danger: color-mix(in srgb, var(--color-danger), black 40%);

  --color-dark: #314158;
  --color-light: #f8f9fa;
  --color-border: #e2e8f0;
}
```

Each semantic color needs three tokens: `--color-<name>`, `--color-light-<name>` (soft backgrounds), and `--color-dark-<name>` (hover and soft text).

The package's small global stylesheet is injected automatically when you import from `reaxify/components` or `reaxify/providers`. It is also available as `reaxify/style.css` if you need to import it manually.

## Quick start

```tsx
import { Alert, Button } from "reaxify/components";

export default function Example() {
  return (
    <Alert color="success" variant="soft">
      <Alert.Content>
        <Alert.Title>Saved</Alert.Title>
        <Alert.Description>Your changes were saved.</Alert.Description>
      </Alert.Content>
      <Alert.Action>
        <Button size="sm">Undo</Button>
      </Alert.Action>
    </Alert>
  );
}
```

All interactive modules are marked `"use client"`, so they work in the Next.js App Router without extra wrappers.

## Entry points

There is no root import. Always import from a subpath:

| Import path          | Contents                             |
| -------------------- | ------------------------------------ |
| `reaxify/components` | UI components                        |
| `reaxify/providers`  | `ThemeProvider`                      |
| `reaxify/hooks`      | React hooks                          |
| `reaxify/helpers`    | Framework-agnostic utility functions |
| `reaxify/types`      | Shared TypeScript types              |
| `reaxify/style.css`  | Global base styles                   |

## Components

Each link opens the component's docs page with live examples and a full props table.

| Component     | Description                                           | Docs                                                                       |
| ------------- | ----------------------------------------------------- | -------------------------------------------------------------------------- |
| `Accordion`   | Expandable sections                                   | [Docs](https://reaxify.vercel.app/?path=/docs/component-accordion--docs)   |
| `Alert`       | Inline status message with icon, content, and actions | [Docs](https://reaxify.vercel.app/?path=/docs/component-alert--docs)       |
| `Avatar`      | User image with fallback, badge, and group            | [Docs](https://reaxify.vercel.app/?path=/docs/component-avatar--docs)      |
| `Badge`       | Small status label                                    | [Docs](https://reaxify.vercel.app/?path=/docs/component-badge--docs)       |
| `Button`      | Button with variants, sizes, loading, and ripple      | [Docs](https://reaxify.vercel.app/?path=/docs/component-button--docs)      |
| `ButtonGroup` | Joined row or column of buttons                       | [Docs](https://reaxify.vercel.app/?path=/docs/component-buttongroup--docs) |
| `Card`        | Container with header, body, and footer               | [Docs](https://reaxify.vercel.app/?path=/docs/component-card--docs)        |
| `Collapse`    | Animated show/hide of content                         | [Docs](https://reaxify.vercel.app/?path=/docs/component-collapse--docs)    |
| `Divider`     | Horizontal or vertical separator                      | [Docs](https://reaxify.vercel.app/?path=/docs/component-divider--docs)     |
| `Drawer`      | Side panel overlay                                    | [Docs](https://reaxify.vercel.app/?path=/docs/component-drawer--docs)      |
| `Fill`        | Flex child that takes the remaining space             | [Docs](https://reaxify.vercel.app/?path=/docs/component-fill--docs)        |
| `InputGroup`  | Label, input, and addon layout                        | [Docs](https://reaxify.vercel.app/?path=/docs/component-inputgroup--docs)  |
| `List`        | List with icon, content, and action slots             | [Docs](https://reaxify.vercel.app/?path=/docs/component-list--docs)        |
| `Menu`        | Dropdown menu anchored to an element                  | [Docs](https://reaxify.vercel.app/?path=/docs/component-menu--docs)        |
| `Modal`       | Dialog with header, body, and footer                  | [Docs](https://reaxify.vercel.app/?path=/docs/component-modal--docs)       |
| `Portal`      | Renders children into the shared overlay container    | —                                                                          |
| `Progress`    | Linear progress indicator                             | [Docs](https://reaxify.vercel.app/?path=/docs/component-progress--docs)    |
| `Skeleton`    | Loading placeholder                                   | [Docs](https://reaxify.vercel.app/?path=/docs/component-skeleton--docs)    |
| `Spacer`      | Empty flexible space                                  | [Docs](https://reaxify.vercel.app/?path=/docs/component-spacer--docs)      |
| `Spinner`     | Loading spinner                                       | [Docs](https://reaxify.vercel.app/?path=/docs/component-spinner--docs)     |
| `Stack`       | Flex row or column layout                             | [Docs](https://reaxify.vercel.app/?path=/docs/component-stack--docs)       |
| `Switch`      | On/off toggle input                                   | [Docs](https://reaxify.vercel.app/?path=/docs/component-switch--docs)      |
| `Table`       | Table with sticky header, striping, and hover         | [Docs](https://reaxify.vercel.app/?path=/docs/component-table--docs)       |
| `Tabs`        | Tab buttons with an animated indicator                | [Docs](https://reaxify.vercel.app/?path=/docs/component-tabs--docs)        |
| `Toggle`      | Headless open/close state for menus, tooltips, etc.   | [Docs](https://reaxify.vercel.app/?path=/docs/component-toggle--docs)      |
| `Tooltip`     | Positioned tooltip with arrow                         | [Docs](https://reaxify.vercel.app/?path=/docs/component-tooltip--docs)     |
| `Typography`  | Headings and body text variants                       | [Docs](https://reaxify.vercel.app/?path=/docs/component-typography--docs)  |

## Common patterns

### Shared props

| Prop        | Values                                                                             | Used by                            |
| ----------- | ---------------------------------------------------------------------------------- | ---------------------------------- |
| `color`     | `primary` `secondary` `success` `info` `warning` `danger` `dark` `light`           | Button, Alert, Badge, Tooltip, ... |
| `variant`   | Button: `solid` `outline` `text` `soft`. Alert and Badge: `solid` `outline` `soft` | Button, Alert, Badge               |
| `size`      | `sm` `md` `lg` (Button also accepts `icon`)                                        | Button, Badge, Avatar, Modal, ...  |
| `as`        | Any element or component                                                           | Most components                    |
| `className` | Tailwind classes, merged with `tailwind-merge` so yours win on conflict            | All components                     |

### Polymorphic `as` prop

Render a component as another element or component while keeping its styles:

```tsx
import Link from "next/link";
import { Button } from "reaxify/components";

<Button as={Link} href="/dashboard">
  Dashboard
</Button>;
```

### Compound components

Multi-part components expose their parts as static properties:

```tsx
<Modal open={open} onClose={close}>
  <Modal.Dialog>
    <Modal.Header>Title</Modal.Header>
    <Modal.Body>Content</Modal.Body>
    <Modal.Footer>
      <Button closeModal>Close</Button>
    </Modal.Footer>
  </Modal.Dialog>
</Modal>
```

### Controlled overlays

`Modal`, `Drawer`, and `Menu` are controlled with `open` and `onClose`. `Tooltip` only takes `open`. The `useToggle` hook is the shortest way to manage that state:

```tsx
import { Button, Modal } from "reaxify/components";
import { useToggle } from "reaxify/hooks";

function Example() {
  const [open, toggle, close] = useToggle();
  return (
    <>
      <Button onClick={toggle}>Open</Button>
      <Modal open={open} onClose={close}>
        <Modal.Dialog>
          <Modal.Body>Hello</Modal.Body>
        </Modal.Dialog>
      </Modal>
    </>
  );
}
```

Inside a `Modal` or `Drawer`, `<Button closeModal>` and `<Button closeDrawer>` close the parent without passing callbacks down. Set `preventClose` on the overlay to block closing with the backdrop or the Escape key.

### Button states

| Prop           | Effect                                                            |
| -------------- | ----------------------------------------------------------------- |
| `loading`      | Shows a spinner, hides the label, and disables the button         |
| `disabled`     | Native disabled: no clicks, disabled styling                      |
| `softDisabled` | Disabled **look** only. Clicks still fire, and no ripple is shown |

## Theming

### Override classes globally

Wrap your app in `ThemeProvider` and pass `extendClasses`. Every key is optional and its classes are merged on top of the defaults.

```tsx
import { ThemeProvider } from "reaxify/providers";

<ThemeProvider
  extendClasses={{
    button: {
      base: "rounded-full",
      size: { md: "px-6" },
      color: { primary: { solid: "shadow-md" } },
    },
    modal: {
      dialog: { size: { md: "max-w-xl" } },
    },
  }}
>
  <App />
</ThemeProvider>;
```

`extendClasses` is fully typed, so your editor autocompletes every component and slot.

### Add custom colors, variants, or sizes

The allowed values are extensible through TypeScript module augmentation. Add a declaration file to your project:

```ts
// reaxify.d.ts
import "reaxify/types";

declare module "reaxify/types" {
  interface ExtendColor {
    brand: true;
  }
  interface ExtendButtonVariant {
    ghost: true;
  }
}
```

Available interfaces: `ExtendColor`, `ExtendSize`, `ExtendButtonVariant`, `ExtendAlertVariant`, `ExtendBadgeVariant`, `ExtendTypographyVariant`.

New values have no built-in styles. Provide them through `ThemeProvider`:

```tsx
<ThemeProvider
  extendClasses={{
    button: {
      color: { brand: { solid: "bg-brand text-white border-brand" } },
    },
  }}
/>
```

And define the token in your CSS: `@theme { --color-brand: #7c3aed; }`.

## Hooks

Import from `reaxify/hooks`. [Docs](https://reaxify.vercel.app/?path=/docs/hooks--docs)

| Hook                                 | Returns                         | Purpose                                                           |
| ------------------------------------ | ------------------------------- | ----------------------------------------------------------------- |
| `useToggle(initial?)`                | `[state, toggle, close]`        | Boolean state for overlays                                        |
| `useDebounce()`                      | `debounce(callback, ms = 1000)` | Debounces a callback; cleared on unmount                          |
| `usePersistedState(initial, config)` | `[state, setState]`             | State saved to `localStorage` or `sessionStorage` with versioning |
| `useDocumentVisible()`               | `boolean`                       | `true` while the browser tab is visible                           |
| `useIsOffline()`                     | `boolean`                       | `true` while the browser is offline                               |
| `usePreventableClose(options)`       | `dismiss()`                     | Escape-key closing that respects `preventClose`                   |
| `useClasses(selector)`               | classes                         | Reads `ThemeProvider` classes (for building your own components)  |
| `useCreateRipple()`                  | `createRipple(event)`           | Material-style click ripple                                       |

## Helpers

Import from `reaxify/helpers`. [Docs](https://reaxify.vercel.app/?path=/docs/helpers--docs)

| Helper                                                        | Purpose                                                     |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| `cn(...classes)`                                              | Joins class names and skips falsy values                    |
| `copy(text)`                                                  | Copies text to the clipboard; resolves to `true` or `false` |
| `isEmpty(value)`                                              | `true` for `null`, `undefined`, `""`, `{}`, and `[]`        |
| `isEmptyValue` `isEmptyString` `isEmptyObject` `isEmptyArray` | Individual checks used by `isEmpty`                         |
| `isServer()`                                                  | `true` when `window` is unavailable (SSR)                   |
| `randomID()`                                                  | Short random hex ID                                         |
| `replacePersianNumbers(text)`                                 | Converts Persian and Arabic digits to English digits        |
| `replaceNonDigits(text)`                                      | Removes everything except digits, `.`, and `-`              |
| `twoDigitNumber(n)`                                           | Pads to two digits: `5` becomes `"05"`                      |
| `scrollIntoView(elementOrSelector, options?)`                 | Smooth-scrolls an element to the center of the viewport     |
| `wait(ms)`                                                    | Promise that resolves after `ms` milliseconds               |
| `asComponent` `createPolymorphicComponent`                    | Utilities for building your own `as`-prop components        |
