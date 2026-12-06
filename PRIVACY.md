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

Nothing else is contacted. The example notes and their images, the tarot art, the fortunes and the map of the world ship inside the vault.

## Your location

Æther uses only the home location you type in settings, unless you turn on *Use location service*, which explains what it involves and asks first. Your location is stored in the plugin's settings in your vault. Don't share or publish your vault's `.obsidian` folder if you'd rather keep it private.

## Changes

Any change to this page is part of the repository's history, so you can see what changed and when.

Questions: open an issue at https://github.com/b1u2th/aether-vault/issues.
