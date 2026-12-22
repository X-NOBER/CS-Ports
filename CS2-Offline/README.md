# CS2 — Offline bundle

A complete, self-contained build of the CS2 browser game for **Windows x64**:
Dust II, all weapons, bots, the main menu, and every asset the game loads while
playing. No internet and no hosting are required.

The game is ~5.7 GB, so this folder stores it in a delivery-friendly form: files
larger than 19 MB are cut into numbered pieces (`.p001`, `.p002`, …) so that no
single file exceeds the 20 MB delivery limit. Running `Rebuild.cmd` once joins
the pieces back together and starts the game.

Everything is included: weapon-finish textures, all music kits, agents and gloves.
Dust II is the only map (the game's menu has the others disabled).

jsDelivr will not serve a repository of this size as a package (its limit is
50 MB), so download it with `git clone` or GitHub's ZIP button.

## Use

1. Download this folder (or clone the repository).
2. Double-click **`Rebuild.cmd`**.
3. It rebuilds `CS2\` next to itself, verifies every file's SHA-256, then launches
   the game in your browser at `http://127.0.0.1:8765/`.

The rebuild is only needed once (or after changing files). After that, start the
game with `CS2\Play CS2.exe`.

Keep the console window open while playing; closing it stops the game.

## What is inside

| Path | Purpose |
| --- | --- |
| `manifest.json` | Every file's target path, size, SHA-256 and piece count |
| `data/` | The payload: whole files plus the `.pNNN` pieces of larger ones |
| `Rebuild.cmd` | Windows assembler: joins pieces, verifies hashes, launches |
| `Rebuild.ps1` | The PowerShell script the .cmd runs |
| `rebuild.mjs` | Cross-platform assembler for machines with Node or Bun |
| `CS2/` | Created by the rebuild: `Play CS2.exe` + `game/` |

## Why pieces instead of plain files

GitHub rejects any file over 100 MB, and simple download paths often cap files
at 20 MB. The map, lighting probes and a few models exceed that, so they are
split at 19,000,000-byte boundaries; their order and hashes are pinned in
`manifest.json`. The rebuild is byte-exact — every file is hash-checked, so a
truncated download fails loudly instead of producing a broken game.

## Requirements

Windows 10/11 with a WebGL 2 browser (Chrome, Edge or Firefox), 4 GB RAM
(8 GB recommended), and about 12 GB of free disk space (download plus rebuilt game).

## Single-file version

`singlefile.html` is a small loader. Copy it into an editor, save it as an `.html`
file and open it in Chrome or Edge. It needs internet: the game streams from this
repository through jsDelivr, with GitHub as the fallback.
