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
## Reflection

Repset is a fitness class booking app made with React and TypeScript. Visitors can browse a weekly timetable, filter classes and save their favourites. After logging in, they can book a spot and add, edit or delete classes. I chose fitness because it feels like a real product, and because booking has clear rules. For example, nobody can book a full class or book the same class twice.

The challenge I remember most was putting the project on GitHub. My first push failed with a 401 error. I believed it had worked, but the repository was still empty. The cause was the size of the upload, and increasing a Git setting fixed it. Since then, I read the error message first and check the result on GitHub before moving on.

My biggest lesson was about accessibility. I did not know what alt text was for. I now understand that a screen reader reads it aloud, and that it appears if an image does not load. This changed how I see design: a page can look finished and still leave some people out.

Login is simulated, so it does not give real protection. The token is stored in sessionStorage, which keeps the user logged in after a refresh but clears when the tab is closed. Its weakness is that harmful JavaScript on the page could read it, which is known as an XSS attack. A real app should use an HttpOnly cookie and check every request on a server.

I used Claude, an AI tool, throughout the project. It wrote almost all of the code and tests, and helped me with Git and deployment. I chose the topic, photos and colours, ran the app and set up the repository. Working this way was fast, but it also showed me that code is only useful to me if I can explain it.

With more time, I would add a real database, so changes are not lost on refresh, and separate accounts for members and staff. I would also build more features myself to become more confident with React.

## AI tools declaration

- **Tool:** Chatgpt , Perplexity 
- **Purpose:** Used to interpret the brief, choose the domain.
- **Extent:** Wrote the code which was taught to us and checked and used to fix some bugs.

## Credits

Photos from Unsplash: [Kike Vega](https://unsplash.com/photos/F2qh3yjz6Jk), [Graham Mansfield](https://unsplash.com/photos/y7ywDXWJ-JU), [Anastase Maragos](https://unsplash.com/photos/7kEpUPB8vNk), [Karsten Winegeart](https://unsplash.com/photos/0Wra5YYVQJE) and [Roxana Popovici](https://unsplash.com/photos/cZ0WYsBFHhs). Colours inspired by a design by Tino on Dribbble.
