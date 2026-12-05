# End-to-end tests — Playwright + TypeScript

E2E suite for the portfolio. It runs against the **production build** (`vite build` + `vite preview`), the same code that gets deployed to GitHub Pages.

```bash
npm run test:e2e          # run the whole suite (builds and starts the server itself)
npm run test:e2e:ui       # Playwright's interactive UI mode
npm run test:e2e:report   # open the HTML report of the last run
```

## Structure

```
tests/e2e/
├── pages/                  # Page Object Model
│   ├── PortfolioPage.ts    # navbar, sections, theme toggle, helpers (overflow, localStorage)
│   ├── ProjectsSection.ts  # category filter and project cards
│   ├── ContactForm.ts      # fields, errors, messages and Web3Forms mock
│   └── MobileMenu.ts       # hamburger button and mobile menu
└── specs/                  # Test cases (they only talk to Page Objects)
```

## Projects (viewports)

| Project            | Viewport  | Runs                              |
| ------------------ | --------- | --------------------------------- |
| `desktop-chromium` | 1440×900  | everything except `mobile-menu`   |
| `mobile-375`       | 375×740   | only `mobile-menu.spec.ts`        |

## What each file covers

### `navigation.spec.ts`: navigation to every section
- The navbar has one link per section and "Home" starts active.
- **One test per section** (generated from the `SECTIONS` list): clicking the link changes the URL to `#section`, puts the section heading in the viewport and marks the link with `aria-current="location"`. It also checks that only one link is active.
- The navbar stays visible (fixed) after scrolling.
- Keyboard accessibility: the first `Tab` focuses the "Skip to content" link.

### `projects-filter.spec.ts`: project filter
- All projects are shown by default and "All" is selected (`aria-pressed`).
- There is one button per category.
- **One test per category**: only cards from that category are shown, the "Showing X of Y" counter matches, and `aria-pressed` updates.
- Going back to "All" restores the list.
- 💡 Expected values are imported from `src/data/projects.ts`, so adding a project doesn’t require editing the tests.

### `theme.spec.ts`: persistent theme toggle
- With no saved preference, the theme follows the system (emulated with `colorScheme: 'light' | 'dark'`).
- The toggle switches the `dark` class on `<html>`, updates `aria-pressed` and saves the choice to `localStorage`.
- The choice **persists after reload**, in both directions (dark → light).
- A saved preference takes priority over the system one (`addInitScript` preloads `localStorage`).
- The toggle works from the keyboard.

### `mobile-menu.spec.ts`: mobile menu at 375px
- The viewport is 375px wide and there is **no horizontal scroll**.
- Desktop navigation is hidden and the menu starts closed (`aria-expanded="false"`).
- The button opens and closes the menu and updates its accessible name ("Open menu" / "Close menu").
- Choosing a section closes the menu, updates the URL and brings the section into view.
- `Escape` closes the menu and returns focus to the button.

### `contact-form.spec.ts`: form validation
- **Empty**: one error per field, a "Please fix the 3 highlighted fields." summary, `aria-invalid="true"` and `aria-describedby` pointing at the message, focus on the first invalid field and **no request sent**.
- **Invalid email**: only the email shows an error, it receives focus, and nothing is sent.
- Fixing a field clears its error.
- **Valid**: the POST to `https://api.web3forms.com/submit` is intercepted with `page.route`, so tests never send real email. The test checks the method, the JSON `Content-Type`, that the body includes the access key, an empty honeypot and the values, the success message, and that the form is cleared.
- **Server error** (HTTP 500): an error message is shown and the typed data is kept.

## Design decisions (talking points for interviews)

- **Page Object Model**: specs contain no selectors. If the markup changes, only one file in `pages/` needs updating.
- **Locators by role and accessible name** (`getByRole`, `getByLabel`) instead of CSS classes or `data-testid`. The tests double as accessibility checks: if a button loses its accessible name, the test fails.
- **No arbitrary waits for synchronization**: web-first assertions (`toHaveCount`, `toBeInViewport`, …) retry on their own, e.g. while the filter animation finishes. The only fixed pause (300 ms) is there to confirm a request was *not* sent.
- **Tests aren’t bent to pass**: when one failed (the mobile menu changed the URL but didn’t scroll, because the menu unmounted mid-jump), the app code was fixed and the assertion stayed the same.
- **Network mocked only at the edge**: only the form POST is intercepted; the rest of the page is served for real.
