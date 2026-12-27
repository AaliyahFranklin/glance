# glance - display

A view-only dashboard that runs full screen on a monitor on my shelf. It shows my tasks, calendar events, weather, and the time, so I can see my day from anywhere in the room.

![display - light mode](../screenshots/display-light.png)

## Features

- **Tasks** — shows my task list, which syncs from the desktop app through Supabase (view only, no add or edit)
- **Calendar** — today's and tomorrow's events from supabase
- **Weather, Time, and Date** — current weather, a live clock, and today's date
- **Automatic Dark Mode** — switches to dark theme after 7 p.m.
- **Runs on Its Own** — a Raspberry Pi launches Chromium full screen on boot, with no keyboard or mouse attached

![display - dark mode](../screenshots/display-dark.png)

## Tech Stack

- **Hardware:** Raspberry Pi, monitor
- **App:** JavaScript, HTML, CSS web app, displayed in full-screen Chromium
- **Database & Sync:** Supabase (PostgreSQL)
- **APIs:** Google Calendar API, TODO: weather API