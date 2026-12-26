# Cloud Park | كلاود بارك

**A smart parking booking prototype: find a free spot, book it, pay, and manage it all from an Arabic (RTL) interface.**
Built for the **Saudi OpenSource Hackathon 2025** (December 2025).

> موقفك صار أسهل ومضمون: نموذج أولي لمنصة تساعد السائق يلقى موقف متاح ويحجزه، وتعطي المشغّل لوحة تحكم لحالة المواقف.

**[Try the live demo](https://raghadmuawad-art.github.io/cloud-park/)** (enter any name and number, nothing is stored)

| Sign-up | Map | Booking | Admin |
|---|---|---|---|
| ![Sign-up](docs/screenshots/01-register.png) | ![Map](docs/screenshots/02-map.png) | ![Booking](docs/screenshots/03-booking.png) | ![Admin](docs/screenshots/05-admin-grid.png) |

## The problem
Drivers lose time circling for a space, and traditional parking systems give operators little live information. Cloud Park's idea is to combine spot sensors, guided navigation with QR codes, and automatic payment in one platform for companies and public entities.

## What the prototype does
- **Driver app:** sign-up, location permission screen, map and list of spots, quick or manual booking, duration selection, payment screens and receipt
- **Account area:** my bookings (with cancel), cars, addresses, violations, support, language
- **Assistant:** a help chat that answers common questions
- **Admin dashboard:** occupancy, revenue and status per spot, as a grid or on a map

## What is simulated
This is a front-end prototype, so to be clear about its limits:
- Spots, bookings and admin figures are demo data kept in memory, with no backend
- Payment is a simulated flow, and no real payment is taken
- The assistant uses prepared answers, not a live AI model
- Sensors, spot locks and QR navigation are part of the proposed solution, not of this code

## Tech stack
React 18, TypeScript, Vite, Tailwind CSS 4, Radix UI. The interface was designed and first generated with **Figma Make**, then developed as a React project.

## Run it
```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build
```

## Structure
```
src/app/App.tsx            screen flow and booking state
src/app/components/        one file per screen
src/app/components/ui/     shared UI components
src/assets/                logo and map images
```

## Team
Built by a team of three from the Arab Open University. Raghad Muawad was the application programmer.

## Credits
See [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
