# Security

## Reporting a vulnerability

Please **don't open a public issue** for a security problem. Report it privately instead:

- On this repository's **Security** tab, choose **Report a vulnerability**. Only the maintainer sees it.

Include what you found, where (file or feature), the steps to reproduce it, and what someone could do with it. A proof of concept helps, but please don't test against anyone's vault but your own.

This is a one-person project. You'll get a reply within a week, and a fix as soon as one can be made safely. Once it's fixed and released, you're credited in the release notes unless you'd rather not be.

## What's covered

The code Æther itself ships:

- the Æther Loader plugin (`.obsidian/plugins/global-loader`) and the Æther 3D Graph plugin (`.obsidian/plugins/aether-graph-3d`),
- the in-vault updater, which downloads plugin and snippet files from this repository's releases,
- the Glass theme, the CSS snippets and the scripts in `System/Scripts`.

Particularly welcome: anything that could make a note's contents leave the device, run code from a note someone sent you, or make the updater install something other than this repository's release files.

## What isn't

- **Bundled community plugins** (Dataview, Templater, Datacore, Iconic): report those to their authors, on each plugin's own repository. If Æther's way of bundling or configuring one causes the problem, that part is ours.
- **Obsidian itself**: see [obsidian.md/security](https://obsidian.md/security).
- **Services Æther can contact** (GitHub, OpenWeather, map servers; see [PRIVACY.md](PRIVACY.md)): their own security is theirs.

## Supported versions

Only the latest release gets security fixes. The in-vault updater (*Settings → Æther Loader → Advanced*) installs them.
