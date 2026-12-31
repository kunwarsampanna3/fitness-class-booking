# Repset: Fitness Class Booking

A React and TypeScript app for browsing a weekly fitness timetable, booking classes and managing the schedule.

**Live app:** https://kunwarsampanna3.github.io/fitness-class-booking/

**Demo login:** `demo@repset.test` / `demo1234`

## Setup

Requires Node.js 22.12 or later.

```bash
git clone https://github.com/kunwarsampanna3/fitness-class-booking.git
cd fitness-class-booking
npm install
npm run dev
```

Open http://localhost:5173/fitness-class-booking/

Run the Vitest tests with `npm test`. Publish to GitHub Pages with `npm run deploy`.

## Features

- Search and filter classes by category and day
- View class details and save classes
- Log in, log out and protected pages
- Book and cancel classes
- Add, edit and delete classes
- Form validation, with loading, error and empty states
- Works on mobile and laptop, and with a keyboard

Changes are kept in memory, so they are lost when the page is refreshed.

## Screenshots

| Page | Laptop | Mobile |
|---|---|---|
| Home | ![Home page on a laptop](docs/screenshots/home-laptop.png) | ![Home page on mobile](docs/screenshots/home-mobile.png) |
| Classes | ![Class list on a laptop](docs/screenshots/classes-laptop.png) | ![Class list on mobile](docs/screenshots/classes-mobile.png) |
| Manage | ![Manage page on a laptop](docs/screenshots/manage-laptop.png) | ![Manage page on mobile](docs/screenshots/manage-mobile.png) |

## JSON data

`public/data/classes.json` holds 14 classes. Each one looks like this:

```json
{
  "id": "class-1",
  "name": "Sunrise Yoga Flow",
  "category": "Yoga",
  "instructor": "Maya Fernandes",
  "day": "Monday",
  "startTime": "07:00",
  "duration": 60,
  "capacity": 20,
  "booked": 12,
  "level": "Beginner",
  "description": "A steady flow to loosen up stiff joints and start the week with a clear head."
}
```

`duration` is in minutes. `capacity` is the total number of spots, and `booked` is how many are taken.

## Technical choices

- **State:** `useState` for one component, Zustand for saved classes and messages, TanStack Query for classes and bookings, and `AuthContext` for the logged-in user.
- **Routing:** `HashRouter`, because GitHub Pages cannot handle routes on a server.
- **Security:** login is simulated and can be bypassed in the browser. The token is in `sessionStorage`, which clears when the tab closes, but an XSS attack could still read it. A real app would check every request on a server and use an `HttpOnly` cookie.

## Reflection

TODO: write 250 to 400 words.

## AI tools declaration

- **Tool:** Claude (Anthropic)
- **What it did:** Claude explained the brief, suggested the topic, and wrote the code, tests, styling, sample data and this README. It also matched the structure to the techniques taught in the module, tested the app in a browser, took the screenshots, and helped with Git and deployment.
- **How much:** Claude generated almost all of the code.
- **What I did:** I chose the topic from the suggestions, picked the photos and the colour style, ran the app on my computer, and set up the GitHub repository.

## Credits

Photos from Unsplash: [Kike Vega](https://unsplash.com/photos/F2qh3yjz6Jk), [Graham Mansfield](https://unsplash.com/photos/y7ywDXWJ-JU), [Anastase Maragos](https://unsplash.com/photos/7kEpUPB8vNk), [Karsten Winegeart](https://unsplash.com/photos/0Wra5YYVQJE) and [Roxana Popovici](https://unsplash.com/photos/cZ0WYsBFHhs). Colours inspired by a design by Tino on Dribbble.
