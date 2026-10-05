# ExpressRail

ExpressRail is a modern railway booking web app designed to make train search and ticket booking simple, fast, and user-friendly. It was created to demonstrate a realistic online train reservation experience with a polished interface, route search, ticket details, booking flow, and authentication screens.

## Why this project was made

This project was built to:

- help users search for trains by route and date
- show relevant train details such as timing, duration, and pricing
- provide a smooth booking experience for passengers
- simulate a real-world railway app interface in a lightweight front-end project
- practice professional UI design and clean project organization in a static web application

## What the app includes

- Home page with featured routes and train search
- Train detail page with schedule and fare information
- Booking page with seat selection and passenger form
- Authentication screen for login and registration
- Help page with customer support information
- Modern responsive styling for desktop and mobile users

## Project structure

```text
train_tickets/
├── public/
│   ├── assets/
│   │   ├── css/
│   │   │   └── site.css
│   │   └── js/
│   │       ├── auth.js
│   │       ├── booking.js
│   │       ├── home.js
│   │       └── nav.js
│   ├── pages/
│   │   ├── auth.html
│   │   ├── booking.html
│   │   ├── help.html
│   │   ├── home.html
│   │   ├── train-detail.html
│   │   └── ...
│   └── index.html
├── dist/
├── package.json
├── vite.config.js
├── README.md
└── node_modules/
```

## Tech stack

- HTML5
- CSS3
- JavaScript
- Vite (for local development and build)

## How to run the project

1. Open the terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal, usually:

```text
http://localhost:5173/
```

## Production build

To create the final production build:

```bash
npm run build
```

The optimized files will be generated in the `dist/` folder.

## Notes

This is a front-end demo project and uses mock data and local browser storage for demonstration purposes. It is designed to show how a railway booking app can look and behave, rather than connect to a real backend or payment system.

## Future improvements

- add real backend API integration
- connect to a database for bookings and user accounts
- add payment gateway flow
- include real-time seat availability
- add admin dashboard for railway staff
- improve form validation and accessibility

## License

This project is for learning and demonstration purposes.
