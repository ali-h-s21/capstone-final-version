# Little Lemon

A responsive React web app for Little Lemon, a fictional family-owned Mediterranean restaurant in Chicago. Visitors can browse the menu, book a table and try an online order.

## Features

- **Home:** hero, weekly specials, guest reviews and visit details
- **Menu:** dishes grouped by category, with quick jump links
- **Reservations:** booking form with validation and a confirmation summary
- **Order online:** receipt with quantities, delivery fee, total and order confirmation
- **Login:** email and password validation
- **About** and a page-not-found screen

## Getting started

You need [Node.js](https://nodejs.org) 18 or later, which includes npm.

```bash
npm install
npm start
```

The app opens at http://localhost:3000.

| Command         | What it does                           |
| --------------- | -------------------------------------- |
| `npm start`     | Runs the development server            |
| `npm test`      | Runs the unit tests in watch mode      |
| `npm run build` | Creates a production build in `build/` |

## Accessibility

- Skip-to-content link and focus management between pages
- Labelled form fields, with error messages linked to their inputs
- Status messages announced to screen readers
- Reduced motion respected for card animations

## Testing

Tests use Jest and React Testing Library. They cover page rendering, booking form errors and a successful booking.

## Project structure

```
public/            static files, images and the booking API (api.js)
src/
  components/      layout, home sections and booking form
  pages/           one component per route
  data/            menu and navigation
  utils/           date and time helpers
  styles/          CSS split by area
```
