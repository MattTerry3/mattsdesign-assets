# mattsdesign.com file mirror

Some company networks block `framerusercontent.com`, where Framer serves every script, image,
font and 3D model of mattsdesign.com. This repository keeps a copy of those files on GitHub Pages
at `assets.mattsdesign.com`. When the live site sees Framer's files are blocked, it loads these
copies instead.

- `scripts/mirror.py` finds and copies the files (and points them at the mirror).
- `.github/workflows/mirror.yml` runs it every hour, on every push, and from the Actions tab
  ("Run workflow") straight after you publish in Framer.
