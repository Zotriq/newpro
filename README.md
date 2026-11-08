# Weather Dashboard (React + ASP.NET Core)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![.NET](https://img.shields.io/badge/.NET%209-512BD4?style=flat-square&logo=dotnet&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL%20Server-CC2927?style=flat-square&logo=microsoftsqlserver&logoColor=white)

A full-stack weather app. Save your favourite cities, see their current conditions at a glance, and open any city
for details and a multi-day forecast.

## Features

- Search any city and save it to your list
- Live current weather for every saved city on the home page
- Detail page with a multi-day forecast
- Saved cities stored in SQL Server through a .NET minimal API

## Architecture

```
weather-dashboard/  (React + Vite)
   ├─► OpenWeatherMap API: current weather and forecast
   └─► WeatherApi (ASP.NET Core minimal API) ──► SQL Server (saved cities)
```

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/cities` | List saved cities |
| `POST` | `/api/cities` | Save a city |

## Getting started

### Backend

1. Set `ConnectionStrings:DefaultConnection` in `WeatherApi/appsettings.json` to your SQL Server.
2. Run:
   ```bash
   cd WeatherApi
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   dotnet run
   ```

### Frontend

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Create `weather-dashboard/.env` (never commit this file):
   ```env
   VITE_APP_ID=your_openweathermap_key
   ```
3. Run:
   ```bash
   cd weather-dashboard
   npm install
   npm run dev
   ```

## Tech stack

React · Vite · ASP.NET Core 9 (minimal API) · Entity Framework Core · SQL Server · OpenWeatherMap API
