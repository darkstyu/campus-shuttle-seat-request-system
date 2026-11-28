# Campus Shuttle Seat Request System

A responsive, client-side web application for managing campus shuttle routes, peak-hour schedules, live seat selection, booking confirmations, and cancellations.

## Features

- **Dispatch Dashboard**: Summary metrics (active routes, confirmed seats, pending requests, cancelled), next available shuttle card, corridor seat capacity bars, recent request list, and peak-hour timetable.
- **Routes & Schedules**: Search by route, origin, destination, or stop; filter by time-of-day (`All times`, `Morning`, `Afternoon`, `Evening`) and availability (`Seats Open`, `Peak Slots Only`, `Fully Booked`); direct slot selection.
- **Seat Request & Cabin Picker**: Multi-step booking progress tracker, inline accessible form validation, duplicate and capacity checks, interactive 2+2 shuttle cabin seat picker (`1A`–`8D`), live trip summary rail, and printable boarding pass.
- **My Bookings**: Search and status filtering (`All`, `Confirmed`, `Pending`, `Cancelled`), boarding pass preview, confirmation, and cancellation with instant seat release.
- **Dispatch Admin**: Create and remove routes and departure slots, approve individual or all pending requests, and restore default sample data.
- **Theme & Accessibility**: Light and dark color modes, keyboard navigation, focus-visible rings, WCAG AA contrast, and `prefers-reduced-motion` support.

## Project Structure

```text
testproject/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── README.md
└── .gitignore
```

## Running Locally

Open `index.html` directly in a modern browser, or serve the folder over HTTP:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. All routes, schedules, and bookings persist locally in `localStorage`.
