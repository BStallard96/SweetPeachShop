# Sweet Peach Shop

A responsive e-commerce frontend for Sweet Peach Shop, a handmade polymer clay earring business named after our dog, Peach.

I am building this project to develop my web development skills and create the foundation for a future operational store. The current version uses HTML, CSS, and vanilla JavaScript.

## Project status

This is a frontend portfolio demo. Visitors can browse products and manage a shopping cart, but checkout is unavailable. No orders or payments are processed.

The project currently runs locally. Public deployment is planned.

## Features

- Home, Shop, About, Cart, and Contact/FAQ pages.
- Responsive layouts for phone, tablet, and desktop screens.
- Product cards generated from a shared catalog.
- Cart persistence using localStorage.
- Grouped product quantities, product photos, item totals, and a subtotal.
- Quantity controls that update the cart without reloading the page.
- Keyboard focus restoration after cart updates.
- Status messages for shopping actions and saving failures.
- Validation of malformed saved data and outdated product IDs.
- Expandable FAQs using native HTML details and summary elements.

## Screenshots

### Home on desktop

![Sweet Peach Shop homepage with branded hero image](screenshots/home-desktop.png)

### Shop on desktop

![Product catalog showing three handmade earring designs](screenshots/shop-desktop.png)

### Cart on mobile

<img src="screenshots/cart-mobile.png" alt="Mobile shopping cart with product photos, quantity controls, and subtotal" width="375" />

## Technologies

- HTML for page structure and semantic elements.
- CSS Grid, Flexbox, and media queries for layout.
- Vanilla JavaScript for product rendering and cart interactions.
- localStorage for saving cart selections in the browser.
- Git and GitHub for version control.
- Google Fonts: Inter and Playfair Display.

## Run locally

1. Download this repository or clone it:

   git clone https://github.com/BStallard96/SweetPeachShop.git

2. Open the SweetPeachShop folder in VS Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click index.html and select "Open with Live Server."
5. Use the same Live Server address when navigating between pages.

No build step or npm package installation is required.

## Code organization

| File            | Responsibility                                                     |
| --------------- | ------------------------------------------------------------------ |
| index.html      | Homepage and hero section.                                         |
| shop.html       | Shop page and product grid container.                              |
| about.html      | The shop's story and Peach's photo.                                |
| cart.html       | Cart page, feedback area, and demo notice.                         |
| contact.html    | Contact information and expandable FAQs.                           |
| style.css       | Shared styling and responsive layouts.                             |
| products.js     | Shared product names, prices, image paths, and image descriptions. |
| shop.js         | Product card rendering and Add to Cart interactions.               |
| cart.js         | Cart rendering, quantity changes, totals, and focus restoration.   |
| cart-storage.js | Reading, validating, and saving cart data.                         |
| images/         | Product photos and branding assets.                                |

## How the cart works

The cart stores an array of product IDs. Each entry represents one pair of earrings, so repeated IDs represent multiple pairs of the same product.

Shop and Cart read product information from products.js. The Cart page counts matching IDs, calculates item totals, and renders one row per product.

When a quantity changes, the code prepares a copy of the cart and attempts to save it. The displayed cart updates only after saving succeeds.

The renderCart function rebuilds the cart contents without reloading the page. It restores focus to the relevant control, with a fallback when a product row is removed.

Saved data is checked before use. Malformed JSON, unexpected data structures, and unknown product IDs are handled without breaking the page.

## Manual verification

The following behaviors have been checked during development:

- Adding products from Shop and updating the cart count.
- Increasing and decreasing quantities and recalculating totals.
- Removing the final pair of a product and displaying an empty cart.
- Preserving selections after refreshing and navigating between pages.
- Recovering from malformed JSON, incorrect data structures, and unknown product IDs.
- Simulating storage-write failures and confirming quantities stay unchanged.
- Using the cart controls and FAQs with a keyboard.
- Reviewing layouts at phone, tablet, and desktop widths.

These checks are manual. An automated test suite has not yet been added.

## Current limitations

- No backend, database, admin dashboard, or payment integration.
- Product information is maintained in a JavaScript file.
- Cart selections are stored in the current browser and are not synchronized across devices.
- Prices and totals are calculated in the browser for demonstration purposes.
- Inventory availability is not tracked or enforced.

## Planned improvements

- Add automated tests for cart behavior and storage validation.
- Publish a public portfolio demo.
- Connect product and order data to a backend and database.
- Build authenticated product and order management.
- Add inventory handling and Stripe checkout.

Before accepting real payments, the backend will need to validate product prices, quantities, and availability independently of the browser.
