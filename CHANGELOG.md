# Changelog

## Unreleased

- The window stays above a phone's on-screen keyboard, fits pages that use CSS
  zoom, and no longer scrolls the page when it takes focus. These came from
  the copy on bebendesign.com. The window is now `position: fixed`, so a site
  that places it with its own `right` and `bottom` should use `--sprite-origin`.
- Sprite's name font is built into `sprite.css`. The widget no longer loads
  anything from Google Fonts.
- `tools/sync-to-site.sh` changes only Sprite's version, not the site's others.
- When the live AI cannot be reached, for example when its credits run out,
  Sprite says once that his reasoning is limited, turns his status dot amber
  and answers from the script. He returns to the AI by himself when it answers
  again. Added `limitedText` and `apiTimeout`.
- Rewrote the built-in Beben Design script from the current site.
- Beben Design moved to bebendesign.com. The Worker and the chat's link
  allowlist now trust only the new domain; the old one has expired.
- Wrote down the rule for using Sprite: only to help and guide people, from a
  live AI API or a regularly updated script. It is in the README, on the home
  page and in the Worker's prompt.
- Removed the jokes, dancing and secrets from the built-in dialogue and chips.
- The home page and workbench run on their own script, `demo/script.js`.
- The launcher and window from the KN0001 site are now part of Sprite: a glass
  pill, a window that unfolds from it around one shared centre while Sprite
  rides the edge up to the header, and a round stand on small screens.
  `--sprite-origin` places them.
- Added `askPrompt`: the first press of the launcher asks the question it shows.
- The Worker refuses oversized requests, reports a missing key, keeps upstream
  error details in its log and tidies typographic hyphens and spaces.
- A site can bring its own offline script with `dialogues` and `fallbacks`,
  so Sprite still answers without a Worker. Patterns are regular expressions
  or plain words; answers are written like the live brain's, with **bold**,
  `[links](url)` and `- ` lists.
- The offline engine scores every topic instead of taking the first that
  matches, so a greeting no longer hides the question after it, and the
  answers in a topic take turns instead of being drawn at random.
- Replies may link to the page's own site wherever it is served.
- Redrew Sprite as a rounded triangle with arms and legs, after the new
  reference sheets. Each expression now sets a mood colour (green, blue,
  coral, yellow, pink), a pose, a face with a mouth and, where it helps, a
  held prop: signpost, map, magnifier, pin, info card, clipboard, bulb.
- Poses are a two-joint arm rig driven by CSS custom properties, so every
  change of expression tweens. Props stay upright as the arms move.
- Added six customer-care expressions: `waving`, `welcoming`, `pointing`,
  `directions`, `presenting` and `location`. `waving` was an alias of
  `acknowledging` and is now its own expression. The Worker allows all six.
- Sprite now stands on the launcher pill and waves when it appears. A
  full-body guide stands beside his newest reply, and he stands on the panel
  header bar with his head above its top edge.
- New home page in Sprite's mood colours with Fredoka and Nunito type: an
  interactive hero, the five moods, sketches of uses (mall maps, shopping,
  learning apps, dev docs, support desks), the AI connection and setup. The
  workbench moved to `workbench.html`.
- Added Open Graph and Twitter card tags with a link preview image
  (`demo/og-image.png`).
- The launcher pill keeps one width, that of its longest prompt, and the
  prompts crossfade in place instead of resizing it.
- Hovering Sprite on the launcher pill, the panel header or beside the
  replies makes him hop and wave, or wakes him
  if he is asleep, instead of lifting him 3px.
- Added a choreographed self-introduction on first open, configurable with
  `intro`, and `SpriteChat.playIntro()` to replay it.
- Added `palette` and `color` options and the `--sprite-line` custom property.
- Rewrote the Worker persona, the offline "who are you" answers and the
  launcher lines around Sprite's role as the first line of help.
- Sprite is he/him throughout the docs and demo.
- Added `offline`, `offlineText`, `greeting`, `chips`, `pillTexts` and
  `linkHosts` configuration so the widget can serve a site other than
  beben.design without inheriting its dialogue, chips or link allowlist.
- `offline: false` replies with `offlineText` when the Worker is unreachable,
  instead of falling back to the Beben dialogue set.
- `Escape` closes the panel and returns focus to the launcher.
- External links in replies open in a new tab.
- Removed the TTS button. Browser speech synthesis remains behind the scenes
  but has no UI until a good free voice model is selected.
- Removed all interactive yellow highlights from the widget chrome; the face
  remains `#FFBF00`.
- Added soft masked blur at the top and bottom of the chat scroll area, with
  scroll-aware visibility and a gradient fallback.
- Switched the demo workbench accent to white.

## 2.0.0 — 2026-11-05

- Extracted Sprite from beben.design into a standalone public project.
- Rebuilt the widget to the Figma pill and panel exports.
- Replaced the CSS-art face with an SVG face: yellow circle, two vertical pill
  eyes and a minimal mouth.
- Added the central `SpriteEmotion` controller with priorities, temporary and
  persistent states, idle detection, sleeping and waking.
- Added all twelve expressions and one-shot bounce, blink and look-around
  animations.
- Added reduced-motion and page-visibility handling.
- Added a development playground and public demo.
- Added the Worker emotion tag: replies now return `{ reply, emotion }`.
- Added MIT licence.

## Pre-2.0

- The previous widget lived in `beben.design/docs/assets/JS/sprite.js`.
