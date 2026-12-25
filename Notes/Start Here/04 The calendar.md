---
id: 20261225-7b589d
title: The calendar
type: evergreen
status: active
access: shared
tags:
  - tutorial
cssclasses:
  - toolbar
toolbar:
  - label: Start here
    path: Notes/Start Here/00 Start here
    icon: flag
  - label: Main
    path: Main
    icon: home
---
# The calendar

`c` on Main, or the Calendar tile. Month, week, day and year views; `T` jumps to today, `D` `W` `M` `Y` switch views, the arrow keys step.

There's nothing to set up. A note appears on the calendar when its properties have a date:

- `date`: the day it belongs to
- `due`: when it's due (bills and tasks)
- `calendar`: the day of an event, such as an appointment
- `start` and `duration`: a block of time, shown on the day and week grids

The colours come from the note's type, and a second dot shows its status.

**Do:** give the task from the last step a `due` date, then find it on the calendar.

On a phone: swipe left or right for the next or previous period, and tap a day to open it.

## On your phone's calendar (optional)

Calendar sync puts these notes into the calendar app on your phone and computer, so your calendar app raises the reminders, even with Obsidian closed. It's off until you turn it on, and nothing is sent anywhere while it's off.

1. Open *Settings → Æther Loader → Calendar sync* and turn on **Calendar sync**.
2. Under **Your calendar provider**, pick yours:
   - **Google Calendar**: press **Sign in with Google**. That's all. Æther makes a calendar of its own in your Google account, which you can show or hide like any other.
   - **iCloud, Fastmail, Nextcloud** (any CalDAV calendar): fill in the server address, your user name and an app password, press **Find calendars**, then pick one.
3. Choose **What the calendar shows** and a **Reminder**.

Google and the CalDAV calendars sync both ways: move an event on your phone and its note moves too; add an event there and it becomes a note. Any other calendar, Outlook's included, can come in **read only** from its private link (Read-only calendars).

**What gets sent depends on each note's `access`** (see [[05 Ask your agent]]): a note marked `cloud` or `shared` goes to your calendar with its title; any other note goes as a plain busy block named "Æther", unless you choose to show every title. Events that come in from a calendar are made `local`.

**Do:** if you'd like reminders on your phone, set up sync now. The Calendar step of the Getting started tour on Main can take you straight there.

Next: [[05 Ask your agent]]
