# Shanz & Nikz store (demo)

Static storefront. No build step, no payments.

Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

```
index.html          page markup (header, footer, chat)
css/
  variables.css     colours, light/dark theme tokens, base styles
  header.css        top bar, header, nav, dropdowns
  components.css    buttons, product card, chat, toast
  sections.css      hero, categories, grids, footer, product, cart pages
  responsive.css    mobile layout
js/
  data.js           products, menu, banners, categories
  utils.js          helpers (money format, toast, placeholder colours)
  state.js          cart and wishlist logic
  theme.js          light/dark toggle
  components.js     nav, chat/menu toggles, product card, grid
  pages/            home, category, product, cart, wishlist, about, contact
  router.js         hash router and start-up (loaded last)
assets/images/      put real product and banner images here
```
