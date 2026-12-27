# glance - desktop

A desktop dashboard app that brings together daily essentials—to-do list, clock, weather, and calendar—into one clean interface, with data synced across devices via Supabase.

![desktop - light mode](../screenshots/desktop-light.png)

## Features

- **To-Do List** — add, complete, and delete tasks (with Enter-key quick add)
- **Calendar** — Google Calendar integration via OAuth, exposed to the renderer over an IPC bridge
- **Theme Support** — Warm Paper light and dark modes toggled via `data-theme`
- **Quick Glance Shortcut** — Alt + ` one handed shortcut minimizes/restores the window for fast checks
- **Cross-Device Sync** — tasks and calendar events sync to Supabase every 30 minutes
- **Packaged Installer** — built and packaged for Windows with `electron-builder`

![desktop - dark mode](../screenshots/desktop-dark.png)

## Tech Stack

- **App Shell & UI:** Electron, JavaScript, HTML, modular CSS (`home.css`, `events.css`, `todo.css`)
- **Database & Sync:** Supabase (PostgreSQL)
- **APIs:** Google Calendar API (OAuth 2.0)
- **Packaging:** `electron-builder`