# Privacy

Æther is an Obsidian vault and two Obsidian plugins that run on your device. There is no Æther account, server, analytics or telemetry. Nothing you write is sent to the author or anyone else.

This page lists everything Æther itself does that leaves your device or reads from it. Obsidian, and any plugin you add, have their own policies.

## What stays on your device

- **Your notes** are plain Markdown files in the vault folder. Æther reads and writes them there and nowhere else.
- **Settings and small conveniences** (the day's fortune, cached exchange rates, the last weather reading) are kept in the vault's plugin settings or in Obsidian's local storage on that device.
- **Connection arcs** (off until you turn them on; the tour asks; desktop only): Main can draw this computer's open network connections as arcs on the globe, labelled by app. It reads them from the operating system and looks the addresses up in a GeoIP file on your disk. None of it is sent anywhere. The switch is *Traffic on the globe* in *Settings → Æther Loader → Main screen*.

## What goes over the network, and when

Each of these sends an ordinary web request, so the service sees your IP address (or your VPN's) as any website would. Æther adds nothing about you beyond what's listed.

| When | Service | What it receives |
|---|---|---|
| Once a day, if *Check for updates daily* is on (default) | GitHub (`api.github.com`) | A request for this repository's latest release |
| While a note uses a second currency (*Convert other currencies*, default on) | ExchangeRate-API (`open.er-api.com`) | Your primary currency code, once a day |
| Weather, only after you add your own OpenWeather key and a location | OpenWeather (`api.openweathermap.org`) | Your home location rounded to about 1 km, and your key |
| Map data for the home screen, after you agree when asked (*Map data from the internet*) | OpenFreeMap tiles, Mapzen terrain tiles on Amazon S3, public Overpass servers (`overpass-api.de`, then `overpass.private.coffee`, `overpass.kumi.systems`; `maps.mail.ru`, run by VK in Russia, only if you turn on its setting) | The map area around your home |
| *Show VPN exit*, off by default, offered only when a VPN is detected | ipwho.is, then GeoJS | Nothing beyond the request itself; it answers with where your IP address appears to be |
| *Refresh GeoIP database*, only when you press it | DB-IP (`download.db-ip.com`) | A download of their free file; no address of yours is sent |
| Library notes, only when you click a link | Open Library, IMDb, TMDB, Goodreads | Whatever any link opens in your browser |
| Updating, only when you accept an update | GitHub | Downloads of the new plugin and snippet files |
| *Calendar sync*, off by default, every few minutes while Obsidian is open | Google Calendar (`www.googleapis.com`, `oauth2.googleapis.com`, `accounts.google.com`) or the CalDAV server you connect (iCloud, Fastmail, Nextcloud or another), and the address of each calendar link you add | Your user name and app password, and your dated notes as events (see *Calendar sync* below); from a link, nothing beyond the request |

Nothing else is contacted. The example notes and their images, the tarot art, the fortunes and the map of the world ship inside the vault.

## Calendar sync

Off by default. If you connect a calendar in *Settings → Æther Loader → Calendar sync*, Æther sends notes that have a date to that calendar and reads its events back, directly between your device and your calendar provider. Notes not marked `cloud` or `shared` are sent as a plain busy block named "Æther", with no title or text, unless you choose *Every note's title*. Events that come in from a calendar become notes marked `access: local`, so Æther's cloud features leave them alone unless you change that. A calendar link is only read, never written to.

**Google Calendar.** When you sign in with Google, Æther asks for one permission: to make its own calendar, named Æther, and to see and change only that calendar. It can't see your other calendars or anything else in your Google account. The sign-in is kept on that computer. Æther uses this access only to copy events between your notes and that calendar. It doesn't sell the data, share it with anyone, use it for ads, or give it to AI models for training, and no person reads it. You can remove the access at any time in your Google account under *Security → Third-party apps*, or with *Remove access everywhere* in Æther's Calendar sync settings. *Sign out* there only forgets the sign-in on that one device. Æther's use of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. The server address, user name, app password, Google sign-in and links are kept in this device's app storage, not in the vault, so they don't sync to your other devices and aren't in a vault you share. Nothing passes through Æther's author or any other server.

## Your location

Æther uses only the home location you type in settings, unless you turn on *Use location service*, which explains what it involves and asks first. Your location is stored in the plugin's settings in your vault. Don't share or publish your vault's `.obsidian` folder if you'd rather keep it private.

## Changes

Any change to this page is part of the repository's history, so you can see what changed and when.

Questions: open an issue at https://github.com/b1u2th/aether-vault/issues.
