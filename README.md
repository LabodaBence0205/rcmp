# RCMP

A personal training, food and recovery log. One page, no build step.

Hosted as a static page, it installs to an iPhone's Home Screen and works offline. The log, settings and photos live in the owner's Google Drive, reached through an Apps Script web app whose address and token are entered once per device. Nothing personal is stored in this repository.

## Files

- `index.html`: the whole app (styles, markup, script).
- `packs/`: exercise photos in small JSON packs, loaded when first needed. `packs/index.json` maps an exercise to its pack. Photos come from free-exercise-db (public domain).

## Changing it

1. Edit `index.html`.
2. Change the build id in `index.html` (`BUILD`), `sw.js` (`CACHE`) and `version.txt` to the same new value, so installed copies update themselves.

Personal settings (targets, menu, gym split, routine) are data, loaded in the app under Setup. Keep plan files and backups out of this repository.
