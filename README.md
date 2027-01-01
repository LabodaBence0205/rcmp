# RCMP

A personal training, food and recovery log. One page, no build step.

It runs as a Claude artifact: the log, settings and photos live in the artifact's own private storage, never in this repository.

## Files

- `index.html`: the whole app (styles, markup, script).
- `packs/`: exercise photos in small JSON packs, loaded when first needed. `packs/index.json` maps an exercise to its pack. Photos come from free-exercise-db (public domain).

## Changing it

1. Edit `index.html`.
2. Update the artifact from `index.html` and `packs/`. The stored log is untouched by an update.

Personal settings (targets, menu, gym split, routine) are data, loaded in the app under Setup. Keep plan files and backups out of this repository.
