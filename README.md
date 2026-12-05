# Party Palace SaaS: palace switching guide

The app shows one party palace at a time. You choose the palace in one config file. All content for that palace comes from JSON files.

## Folder map (inside `app/core`)

```
config/palace.config.ts      <- choose the active palace (1 line)
mock/palace-registry.ts      <- list of all palaces that exist
mock/mock-data.ts            <- reads the active palace, serves it to the UI
mock/data/
  buddha-palace/             <- one folder per palace (folder name = palace id)
    settings.json  halls.json  amenities.json
    packages.json  gallery.json  testimonials.json
  siddhartha-palace/
    (same six files)
```

## Step 1. Show a different palace

1. Open `app/core/config/palace.config.ts`.
2. Change the id:
   ```ts
   export const ACTIVE_PALACE_ID: PalaceId = 'buddha-palace';
   ```
3. Save. Restart `ng serve`, or rebuild with `ng build`.

A wrong id gives a compile error. Valid ids today: `buddha-palace`, `siddhartha-palace`.

## Step 2. Add a new palace

1. Copy a folder in `app/core/mock/data/`. Rename it to the new id, for example `royal-palace`.
2. Edit the six JSON files inside it (see Step 5).
3. Open `app/core/mock/palace-registry.ts`.
4. Add six imports for the new folder.
5. Add one entry to `PALACE_DATA` with the same id as the folder name.
6. Set `ACTIVE_PALACE_ID` to the new id in `palace.config.ts`.

## Step 3. Change theme

Theme is set per palace, in `data/<palace-id>/settings.json`:

```json
"theme": { "preset": "midnight", "seeds": {} }
```

- `preset` options: `jade`, `midnight`, `rose`, `forest`.
- The list is in `app/core/config/theme-presets.ts`.
- The colors for each preset live in the global stylesheet (`src/styles.scss`, not in this zip).
- `seeds` overrides single CSS variables for one palace, for example `{ "--some-var": "#9A6735" }`. Use variable names from the global stylesheet.
- To add a new preset: add its colors to the global stylesheet under `[data-theme='<id>']`, then add an entry to `theme-presets.ts`.

## Step 4. Production build for a palace

1. Set `ACTIVE_PALACE_ID` in `palace.config.ts`.
2. Run `ng build`.
3. Deploy the `dist` output for that palace.

Repeat for each palace site. The palace id is fixed at build time.

Important: this switch works only on mock data. In `src/environments/environment.ts` (not in this zip), `useMock` must be `true`. When you move to a real API (`useMock: false`), the backend must return the data of the right palace. The JSON files then only act as a fallback for settings.

## Step 5. What each JSON file controls

- `settings.json`: name, tagline, description, phone, WhatsApp, email, address, currency, opening hours, social links, "powered by" link, theme, nav links, hero text and facts, section titles, event types, stats, price note.
- `halls.json`: halls list and hall detail pages. `slug` forms the URL (`/halls/<slug>`). `image` and `gallery` hold photo URLs.
- `amenities.json`: venue features cards.
- `packages.json`: menu packages. `pricePerPlate`, `menuUrl`, `includes`.
- `gallery.json`: home page gallery.
- `testimonials.json`: customer reviews.

## Step 6. Images

- `image` set to `null` shows a built-in artwork placeholder. The app does not break.
- To use real photos, put the full image URL in `image` (halls, gallery, hero in settings) or in `gallery` of a hall.
- A hall with an empty `gallery` hides its Photos tab and photo section.

## Optional fields (set to `null` or empty)

- `halls[].capacity`, `halls[].area`: `null` hides or skips them.
- `halls[].capacities`: `[]` shows no guest-count lines on the card.
- `packages[].minGuests`: `null` hides the "For N guests or more" line.
- `settings.priceNote`: `""` hides the price note.

## Siddhartha Palace data: items to confirm

- No photo URLs were available. All images are `null`.
- Grand Lumbini Hall capacity was not given. It is `null`.
- Package minimum guests were not given. They are `null`.
- Both menu packages point to the same `menuUrl` (`View Menu/236`), copied from the website. Check if each menu needs its own link.
- Theme `midnight` was chosen as the closest fit. The site brand is bronze and gold, which no preset matches exactly.
- One review (about a visa consultancy) was left out. It is not about the palace.

## Changes made to existing code

- `site.models.ts`: `Hall.capacity` and `PartyPackage.minGuests` now allow `null`.
- `packages.ts` and `hall-detail.ts`: hide the minimum-guests line and the price note when empty. A package with no minimum no longer pre-fills the guest count.
- `hall-detail.ts`: hides the Photos tab and section when the hall has no photos.
- `mock-data.ts`: reads from the active palace instead of fixed JSON files.
