# E-Store Product Dashboard

A vanilla JavaScript e-commerce admin dashboard with full CRUD functionality, built as a frontend learning project. Connects to the [Fake Store API](https://fakestoreapi.com) to fetch, create, update, and delete products through a single reusable modal interface.

## Features

- **View all products** — fetched on page load and rendered in a responsive grid
- **View single product** — real-time GET request per item, shown in a modal
- **Add a product** — modal-based form, POSTs new product data to the API
- **Edit a product** — same modal/form reused in "edit mode," pre-filled with existing data, PUTs changes to the API
- **Delete a product** — removes the item via the API and updates the grid instantly

All create/edit/view interactions share a single modal (`#product-modal`) and a single dynamically-rendered form (`renderForm(mode, product)`), rather than separate pages or duplicated markup.

## Tech Stack

- **HTML/CSS/JavaScript** — no frameworks, no build step
- **Tailwind CSS** (via CDN, browser build) — utility classes for layout and cards
- Custom CSS (`style.css`) — bespoke styling for the modal and form elements
- **Fake Store API** — public REST API for product data (note: POST/PUT/DELETE requests are simulated by the API and don't persist after a page refresh)

## Design

Cards are styled to resemble hanging price tags, playing off the brown/beige/marigold palette, with category badges as "stamps" and mono-spaced pricing for a receipt-like feel.

## Project Structure

```
├── index.html      # Page shell, modal container, ADD button
├── style.css       # Custom styles (modal, form, cards)
└── script.js       # All logic: fetch calls, rendering, event handling
```

## Running Locally

No build tools required — just open `index.html` in a browser, or serve the folder with any static server (e.g. VS Code's Live Server extension).

## Live Demo

Check out [Product Dashboard/](https://magadjiya.github.io/stemlab-ecommerce_product_dashboard/) to see it live.

## Known Limitations

- Fake Store API's write operations (POST/PUT/DELETE) don't persist server-side — changes only reflect in the current browser session
- No client-side form validation yet (empty fields can be submitted)