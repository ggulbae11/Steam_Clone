# Steam Clone

Steam store UI and flow clone project.

## Current Structure

```text
public/
  images/              # static assets
src/
  components/          # reusable UI blocks
  data/                # mock data
  pages/               # page entry scripts
  styles/              # shared and page styles
  utils/               # cart and pricing helpers
cart.html              # cart page entry
game.html              # game detail page entry
index.html             # home page entry
```

## Page Entry Points

- `index.html` -> `src/pages/home.js`
- `cart.html` -> `src/pages/cart.js`
- `game.html` -> `src/pages/game.js`

## Next Steps

1. Reshape the home screen to match the Steam store layout.
2. Extract the header and store navigation into shared components.
3. Refine colors, spacing, and interactions toward the Steam feel.
4. Expand mock data into a cleaner JSON or API-driven structure.
