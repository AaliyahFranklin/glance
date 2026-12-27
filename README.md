# glance

One dashboard, two devices. Tasks live in a Supabase database and calendar events come from Google Calendar. A desktop sidebar and a shelf display show them in different ways, so I can see my day at a glance and get back to work.

![glance desktop](screenshots/desktop-light.png)
![glance desktop](screenshots/desktop-dark.png)
![glance display](screenshots/display-light.png)
![glance display](screenshots/display-dark.png)

## The Devices

| Device | What it is | Stack 
|---|---|---|---|
| [`desktop/`](desktop/) | Sidebar with tasks, today's calendar events, and date toggled by a keyboard shortcut | Electron, JavaScript, Google Calendar API 
| [`display/`](display/) | View-only shelf monitor with tasks, events, weather, time, and date | Raspberry Pi, JavaScript web app in Chromium 

## Why I Built It

As a university student with ADHD, keeping track of my tasks and calendar across two separate phone apps was a recipe for distraction. I wanted one place to see what I needed at a glance, then get back to work. Both devices are built around that.

**Desktop sidebar**
- **Minimal on purpose.** Too much visual clutter makes things harder for me to find, so it only shows today's calendar events and my tasks.
- **Narrow, so it doesn't clash.** I usually have multiple windows open already, and the sidebar stays small so it doesn't add to the clutter.
- **A shortcut to show and hide it.** One handed keyboard shortcut quickly brings it up and also puts it away.
- **Toggle dark mode.** Manual light/dark toggle makes late night work easier on the eyes. 

**Shelf display**
- **Same goal, more room.** It's a full monitor on my shelf, so I can see my day from across the room while I'm getting ready.
- **View only.** Tasks are added on the desktop, and the display just shows them, along with today's and tomorrow's events, the weather, the time, and the date.
- **Automatic dark mode.** It switches to dark after 7 p.m., while the desktop app has a manual light/dark toggle.



## How It Fits Together

```
Google Calendar ───► desktop app ──► Supabase (tasks and events) ──► display
```

The desktop app saves tasks and events in supabase. The display picks them up after a short delay.

## Tech

Electron · JavaScript · Supabase (PostgreSQL) · Google Calendar API (OAuth 2.0) · Raspberry Pi 

## Note

This is a personal project, so it isn't set up for others to run. It needs your own Google Cloud and Supabase accounts. The code and screenshots are here to show how it works.