# Contributing

Thanks for wanting to help. Here's how things work.

## Issues

Use one of the three forms when you open an issue:

- **Bug report**: something doesn't work as it should.
- **Feature request**: an idea, or something you'd like Æther to do.
- **Translation problem**: wrong, missing, awkward or cut-off text in your language.

Every required field matters: an issue that's missing one is closed automatically with a note saying what's missing, and it reopens by itself once you edit the issue to add it. One problem or idea per issue.

## Translations

Æther follows your device's language: dates, numbers and currency for any of them, and the interface text in English, Spanish and Japanese so far. If yours is missing or wrong, help correct it. Each language is one file, `.obsidian/plugins/global-loader/lang/<code>.json` (`es`, `ja`, `pt-BR`...), holding any of the interface's strings by key; anything missing falls back to English.

- **A fix to an existing language:** open a **Translation problem** issue, or a pull request changing that language's file.
- **A new language:** run the command **Export string table** in Obsidian; it writes `lang/en.json` with every string. Copy it to `lang/<code>.json`, translate the values (never the keys), keep `{placeholders}` as they are, and give plurals the forms your language needs (`key.one`, `key.few`, `key.other`...). Open a pull request with the file; a partial translation is welcome, since untranslated strings stay in English.

## Pull requests

- Open an issue first for anything bigger than a small fix, so we can agree on the approach before you spend the time.
- One change per pull request, on its own branch, with the template filled in.
- Test on a fresh copy of the vault (a new download), not only your own.
- Keep personal notes, paths, names and keys out of it.

## Licence of contributions

Æther's code is under the [PolyForm Noncommercial License 1.0.0](LICENSE) and its content under [CC BY-NC 4.0](LICENSE-CONTENT).

By opening a pull request you agree that:

1. your contribution is your own work (or you have the right to submit it), and
2. it is licensed under the same terms as the part of Æther it changes, **and** you grant b1u2th a perpetual, worldwide, royalty-free licence to use, change and relicense it, including under commercial terms.

The second point lets Æther offer commercial licences later without having to track down every contributor. If you'd rather not agree to it, say so in the pull request before it's merged.
