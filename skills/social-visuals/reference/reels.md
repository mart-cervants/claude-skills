# Silent animated Reels (9:16) from a storyboard

Builds a Reel without any AI video model: scenes are HTML (same brand tokens as the cards), animated as a pure function
of time, captured frame by frame with headless Chrome and piped straight into ffmpeg. No frame files are kept.

## Files
- `templates/reel-scene.html` — scene types `steps` (title + items revealed one by one with a flat line icon) and `outro`.
  Header comment lists the storyboard schema and the icon names.
- `scripts/render_reel.mjs` — `node render_reel.mjs --kit <kit> --storyboard calendar/<reel>.json --out <file.mp4> --contact <sheet.png>`.
  Needs ffmpeg on PATH. ~1.5 min for 20 s at 30 fps.

## Workflow
1. Storyboard first (text per scene); the owner approves the words.
2. Render a **preview outside `designs/`** (scratch or the kit's local `reels/` folder) with `--contact`.
3. Look at the **contact sheet (8 frames)**, not every frame; the owner watches the mp4.
4. Only after the owner approves, set `"status": "approved"` in the storyboard and render the final.
5. Upload the mp4 to the media host and schedule it as a Facebook Reel (`facebookData.type = "REEL"`). Create one test draft first.

## Specs (third-party guides; not verified against Meta's own page)
9:16, 1080x1920, 3–90 s, mp4/mov, H.264 + AAC. Keep text inside y=250–1670 (UI covers the top and bottom).
Silent is the default: no voice or music licences to manage. If a realistic AI voice is added later, Meta may require an "AI info" label.
