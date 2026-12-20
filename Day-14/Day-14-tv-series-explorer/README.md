# TV Series Explorer (Angular)

TV Series Explorer application built with Angular `HttpClient`, Services & Dependency Injection, Custom Pipes, Routing, Bootstrap 5, and the public [TVmaze REST API](https://www.tvmaze.com/api).

## Features

- **Routes**: `/home`, `/shows`, `/shows/:id`, `/shows/:id/episodes`
- **Service (`ShowService`)**: `getAllShows()`, `getShowById(id)`, `searchShows(name)`, `getEpisodesByShowId(id)`
- **Custom Pipes**: `ratingStatus`, `runtimeFormat`, `genreFormat`, `shortDescription`, `showStatus`
- **Search & Filters**: Live TVmaze search plus language, genre, rating, status, and season filters

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200` in your browser.
