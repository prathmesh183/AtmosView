# AtmosView

A weather dashboard for the cities you follow, with live sky scenes, hourly and 5-day forecasts.

**Stack:** React, Vite, Tailwind CSS, Node.js, Express, MongoDB, OpenWeatherMap.

**Note:** register an account in the app first. City and weather endpoints, including `/api/weather/:city`, need a login token.

## Features
- Add, view and remove tracked cities
- Details: humidity, wind speed, sunrise and sunset
- 24-hour temperature chart and 5-day forecast
- Animated scenes based on weather and local time of day
- Weather refreshed every hour and on server start

## Setup
Requires Node.js 22.12+, a MongoDB database and an OpenWeatherMap API key.

Backend:

    cd server
    cp .env.example .env    # then fill in your values
    npm install
    npm start

Frontend, in a second terminal:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Tests
Run `npm test` inside `server` and inside `client`.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/weather/:city | Current weather for a city |
| GET | /api/cities | Tracked cities |
| POST | /api/cities | Track a city, body: { "name": "Pune" } |
| DELETE | /api/cities/:id | Stop tracking a city |
| GET | /api/cities/:id/forecast | Hourly and 5-day forecast |
| GET | /api/health | Server health |

## Design decisions
- Each city document stores its latest weather, so the dashboard needs one query.
- A unique index on the OpenWeatherMap city id prevents duplicates.
- Forecasts are cached in memory for 30 minutes to respect API limits.
- The API key stays on the server.

## Limitations
The cache and hourly job assume a single server.

## Authentication
POST /api/auth/register and /api/auth/login take an email and password and return a JWT. City and weather routes require it as a Bearer token. Passwords are hashed with bcrypt. The token is kept in localStorage, which is simple but exposed to script injection; an httpOnly cookie would be safer in production.
