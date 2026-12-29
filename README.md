# Sprite

Sprite is a small, expressive rounded triangle with arms and legs who guides
visitors around a site. He is the first line of help before any human: he
answers questions, including indirect ones, explains how things work, points
the way and shows visitors how to reach a person. His colour and pose change
with his mood. This repository is the standalone home of his body rig, motion
system, chat widget and Cloudflare proxy. It is the source of truth; the copy at
[bebendesign.com](https://bebendesign.com) is a vendored build.

- No framework
- No runtime dependencies
- One `sprite.css` and one `sprite.js`
- SVG body rig, CSS transforms, small amount of vanilla JavaScript
- 38 expressions, each a mood colour, a pose, a face and sometimes a prop
- A choreographed self-introduction on first open
- Idle behaviour, blinking, sleeping and reduced-motion support

## The rule

**Sprite is only used to help and to guide people.** Calling customer support
is already a nightmare for the person on the line, and expensive for whoever
answers. He exists to spare people that call. Before you put him on a page,
check all four:

1. **He helps or he points.** Every line he says answers a question or leads
   somewhere useful. No adverts, upselling, attention-seeking pop-ups or
   entertainment. He is never only decoration.
2. **His answers come from a live source.** Either a live AI API with the
   site's own facts behind it, or a script that is regularly updated. If a site
   has neither, it does not get a Sprite: a guide with old answers sends people
   straight back to the phone.
3. **A script has an owner and a date.** Someone checks it whenever the site
   changes, and at least every three months, and writes the date at the top of
   the file. If nobody will, take him down.
4. **He never blocks the way to a person.** He says when he doesn't know instead
   of guessing. When someone asks for a human, he shows how to reach one at
   once, and never makes them get past him first.

The home page and workbench here follow it too: their script is
[`demo/script.js`](demo/script.js), and this project's own pages are the only
place where Sprite himself is the subject.

## Demo

Live: https://luishowin.github.io/sprite/

Open `index.html` directly or run a local server:

```bash
python3 -m http.server 8130
# http://127.0.0.1:8130/
```

`index.html` is the home page: Sprite's moods, sketches of where he can work
(mall maps, shops, learning apps, docs, support desks), how the AI connection
works and how to install him. The live widget runs on it.

`workbench.html` is the character workbench. It contains the 38-state sheet,
the live widget, animation playback (including the introduction), idle timing
controls, reduced-motion emulation and the eye and arm sliders.

The demo runs offline, on the script in `demo/script.js`. The real site points
the same widget at its Worker.

## Quick start

```html
<link rel="stylesheet" href="sprite.css">
<script src="your-sprite-script.js"></script>
<script src="sprite.js"></script>
```

`your-sprite-script.js` sets `window.SPRITE_CONFIG` with your site's answers;
copy `demo/script.js` as a starting point. Without it Sprite answers as
bebendesign.com, which is wrong anywhere else. The widget injects its own DOM and
starts in its neutral state. Do not add markup to the host page.

To use the live brain, define the configuration before the script:

```html
<script>
  window.SPRITE_CONFIG = {
    apiUrl: 'https://your-worker.example.workers.dev',
    maxHistory: 12
  };
</script>
<script src="sprite.js"></script>
```

`SPRITE_CONFIG` defaults to the Beben proxy. Set `apiUrl` to `''` for a fully
offline, pattern-matching Sprite.

### Using Sprite on another site

The built-in offline dialogue, page chips and launcher lines are written for
bebendesign.com. A different site should replace them rather than inherit them:

```html
<script>
  window.SPRITE_CONFIG = {
    apiUrl: 'https://your-worker.example.workers.dev',
    offline: false,                 // never answer with Beben copy
    offlineText: 'My brain is unreachable right now. The site still works.',
    greeting: 'Hi. I can explain this project, the prototypes and how to help.',
    chips: ['What is this?', 'Show me the prototypes', 'How can I help?'],
    pillTexts: ['How far along is it?'],
    askPrompt: true,                // the first press asks that question
    sections: { support: '#011-support' },
    linkHosts: ['https://github.com/luishowin', 'https://luishowin.github.io'],
  };
</script>
<script src="sprite.js"></script>
```

| Option | Default | Meaning |
| --- | --- | --- |
| `apiUrl` | Beben proxy | Worker endpoint. Empty means offline. |
| `offline` | `true` | `false` disables Beben's offline dialogue set and replies with `offlineText` when the brain is unreachable. |
| `offlineText` | generic sentence | Plain reply (limited inline HTML) used when `offline` is `false`. |
| `limitedText` | one sentence | Said once, before a scripted answer, when `apiUrl` is set but the live AI cannot be reached. An empty string turns it off. |
| `apiTimeout` | `20000` | Milliseconds to wait for the live AI before answering from the script. |
| `greeting` | generic greeting | First message in an empty conversation once the introduction has been seen. |
| `intro` | built-in script | Array of `{ text, emotion }` beats played the first time a visitor opens the chat. `false` disables it. |
| `palette` | reference colours | Override any mood colour: `{ green, blue, coral, yellow, pink }`. |
| `color` | none | Lock Sprite to one body colour for every mood. |
| `chips` | page-aware Beben set | Array of quick chips used on every page. |
| `pillTexts` | five Beben lines | Rotating launcher labels; the first is shown initially. |
| `askPrompt` | `false` | `true` makes the first press of the launcher ask the line it shows, so the window opens on an answer. Only for `pillTexts` that are questions. |
| `sections` | Beben paths | Named paths for the offline engine and `navigateTo()`. |
| `linkHosts` | none | Extra external origins the chat may link to, matched by prefix. |
| `dialogues` | none | The site's own offline script: `{ topic: { patterns, responses, weight } }`. Replaces the Beben set, even when `offline` is `false`. |
| `fallbacks` | `offlineText` | Answers for questions the site's script does not cover: `[{ text, emotion, chips }]`. |

`Escape` closes the panel and returns focus to the launcher. External links
open in a new tab.

### The introduction

The first time a visitor opens the chat (tracked in `localStorage` under
`sprite-intro-v1`), Sprite introduces himself in four beats, each with its own
pose:

| Pose | Line |
| --- | --- |
| `waving` | Hi there. I'm Sprite. |
| `presenting` | I'm the first friendly face you'll meet here. I answer questions, explain how things work and help you find what you came for. |
| `directions` | You don't need the right words. Tell me what you're trying to do, and I'll point you the right way. |
| `welcoming` | And if something needs a real person, I'll show you exactly how to reach one. So, where would you like to start? |

Each beat shows the typing dots for a pause sized to the line. Typing or
picking a chip drops the rest of the script; closing the panel posts it at
once. With reduced motion the whole script appears immediately. Replay it with
`SpriteChat.playIntro()`. Replace it per site:

```js
window.SPRITE_CONFIG = {
  intro: [
    { emotion: 'waving', text: "Hi, I'm Sprite, the help desk for Acme." },
    { emotion: 'pointing', text: 'Ask about orders, returns or opening hours.' },
  ],
};
```

## Design

The visual language comes from the Figma exports in `design/figma/`:

| Token | Value |
| --- | --- |
| Body | Rounded triangle, mood colour |
| Moods | green `#8BCB9B`, blue `#8ED1E1`, coral `#F5836B`, yellow `#FFD45E`, pink `#F6B4B6` |
| Line | `#1F3347` on the body; `--sprite-line` outside it |
| Props | Cream `#EFE3CF` |
| Panel | `#0C0C0C` |
| Panel bar / input | `#000000` |
| Sprite bubble | `#212121` |
| User bubble | `#424242` |
| Border | `#2A2A2A` |
| Online | `#27C45E` |
| Type | IBM Plex Mono |
| Panel | 457 × 664, 37.5px radius, 8px around the bars |
| Pill | 57px high, 999px radius, dark glass; a 50px round stand up to 768px wide, 46px up to 480px |
| Pill label | Inter or the system sans, 16px |
| Launcher figure | 54 × 65px, standing on the pill |
| Guide beside replies | 44 × 53px |
| Header avatar | 52 × 63px standing figure, head above the bar |

Sprite is one rounded-triangle body (head and torso together) on two stubby
legs. Each arm is a two-joint rig: the upper arm rotates by `--arm-l-a` /
`--arm-r-a` and the forearm by `--arm-l-b` / `--arm-r-b`, measured in degrees
away from the body. Because poses are CSS custom properties, every change of
expression tweens: arms swing, the body colour crossfades and held props stay
upright. CSS custom properties also move and scale each eye independently.

Marks drawn outside the body (the `?`, action lines, a signpost's pole) use
`--sprite-line`. It is navy by default and light inside the dark widget; set it
on `.sprite-character` when embedding Sprite on a dark page.

### The launcher and the window

The pill unfolds into the window and folds back into it. The window's corner,
the header bar, the message box and the pill's round end all curve around one
point, so the pill turns into the message box in place and Sprite rides the
rising edge up to the header. Two registered custom properties drive it:
`--fold-x` and `--fold-y`, from 1 (folded) to 0 (open). `sprite.js` measures the
pill and sets `--pill-w`.

`--sprite-origin` is the distance of that shared point from the corner of the
viewport. Set it on `#sprite-widget`, in a stylesheet loaded after
`sprite.css`, to line Sprite up with a rounded corner of your own page.

## Emotion API

```js
SpriteEmotion.setEmotion('excited', { duration: 1800 });
```

Options:

| Option | Type | Default | Meaning |
| --- | --- | --- | --- |
| `duration` | number | emotion default | Temporary state in milliseconds |
| `priority` | number | emotion default | Higher values interrupt lower values |
| `persistent` | boolean | emotion default | Set the new resting state |
| `force` | boolean | `false` | Ignore the current priority |
| `immediate` | boolean | `false` | Skip the transition |

Supported identifiers:

`neutral`, `curious`, `thinking`, `understanding`, `happy`, `excited`, `surprised`, `realized`,
`acknowledging`, `working`, `processing`, `typing`, `searching`, `reading`, `tools`, `writing-creating`,
`listening`, `speaking`, `happy-closed`, `content`, `focused`, `determined`, `concerned`, `confused`,
`unsure`, `tired`, `sleep`, `error`, `warn`, `success`, `love-like`, `idle-blink`.

The customer-care set covers greeting, directions and explanation:

| Expression | Mood | Pose |
| --- | --- | --- |
| `waving` | green | waves with one arm |
| `welcoming` | coral | arms open wide |
| `pointing` | coral | points into the page |
| `directions` | yellow | holds a signpost |
| `presenting` | blue | presents an info card |
| `location` | blue | holds a map pin |

`looking-around` remains available as an animated idle state. Earlier emotion
names such as `smiling`, `smug-proud` and `sleeping` are accepted as aliases.

Other controller methods:

```js
SpriteEmotion.reset();                 // back to neutral
SpriteEmotion.wake();                  // leave the sleeping state
SpriteEmotion.sleep();                 // sleep now
SpriteEmotion.touch();                 // register visitor activity
SpriteEmotion.playBlink({ double: true });
SpriteEmotion.playLookAround();
SpriteEmotion.setReducedMotion(true);  // null returns to the system setting
SpriteEmotion.configure({ sleepAfter: 10000 });
SpriteEmotion.getState();
SpriteEmotion.onChange(fn);            // returns an unsubscribe function
```

`SpriteChat` exposes convenience wrappers:

```js
SpriteChat.setEmotion('happy', { duration: 2000 });
SpriteChat.react('smug-proud');
SpriteChat.wake();
SpriteChat.sleep();
SpriteChat.getEmotion();
```

### Events

Any part of the page can ask Sprite to react without importing anything:

```js
document.dispatchEvent(new CustomEvent('sprite:emotion', {
  detail: { emotion: 'excited', duration: 2200 }
}));
```

That is the intended integration point for a successful form submission, a
completed tool action or a game win.

## Behaviour

- Neutral is the resting state.
- Blinking is randomised at roughly 4–7 second intervals, with occasional
  double blinks.
- After 5–10 seconds of inactivity Sprite occasionally looks around.
- After 60 seconds he sits down and sleeps.
- Any pointer, key, focus, scroll or chat interaction wakes him and resets the
  inactivity clock.
- Idle behaviour is held off while the chat panel is open or a reply is being
  generated.
- A higher-priority conversational reaction interrupts an idle look.
- `prefers-reduced-motion` stops blinking, looking around, bounce and breathing.
- Timers and CSS animations pause when the page is hidden.

All timings live in the `TIMINGS` object inside `SpriteEmotion`, or can be
overridden with `window.SPRITE_CONFIG.idle`.

### Voice output

The visible TTS button was removed in November 2026. The browser speech
synthesis path (`speak()` and `toggleTTS()`) remains in the file, but
`ttsEnabled` stays off and `toggleTTS()` no-ops while the button is absent.
Re-add the header button when a good free voice model is chosen.

The chat scroll area also fades into a soft blur at its top and bottom edges.
The blur only appears when content is actually hidden beyond that edge, and a
gradient fallback is used where `backdrop-filter` is unavailable.

## Conversational integration

The offline fallback maps dialogue intent to expressions. The live Worker asks
the model for a hidden emotion tag and returns it as a validated `emotion`
field. If an older Worker is deployed, the widget still works and falls back to
`smiling`. Redeploy the Worker to let the live brain choose the six
customer-care expressions.

The conversational targets are:

| Signal | Expression |
| --- | --- |
| Visitor achieves something | `excited` |
| Sprite helps complete a task | `happy` |
| Visitor admits Sprite was right | `smug-proud` |
| Friendly interaction | `smiling` |
| Clearly hostile interaction | `sad` |
| Cheeky remark | `suspicious` |
| Illogical statement | `confused` |
| Obscure or unusual question | `curious` |
| Bad joke | `unimpressed` |
| Prolonged inactivity | `sleeping` |

Disagreement, correction and constructive criticism are deliberately not
treated as hostility.

## Adding an expression

Add one entry to `EMOTIONS` in `sprite.js`:

```js
'my-expression': {
  mood: 'yellow',     // body colour from the palette
  pose: 'hold',       // arm and leg rig from POSES
  eyes: 'smile',      // shape from EYES (right: overrides the right eye)
  mouth: 'grin',      // shape from MOUTHS
  prop: 'map',        // held object from PROPS, for poses that hold one
  accent: 'lines',    // floating mark from ACCENTS
  tilt: -2,           // whole-body lean in degrees
  priority: 14,
  duration: 3000,
}
```

A new pose is one line in `POSES`: `[upper, fore, hand]` for each arm, with
angles in degrees away from the body. Tune it live with the arm sliders in the
demo, then copy the numbers.

Then add the name to the allowlist in `worker/sprite-proxy.js` if the live
brain should be able to choose it. The demo builds its state sheet and buttons
from `SpriteEmotion.emotions`, so the new expression appears automatically.

If the expression needs a one-shot movement, add a reaction class in
`sprite.js` and a matching keyframe in `sprite.css`.

## Worker

`worker/sprite-proxy.js` is a Cloudflare Worker that holds the Fireworks API
key. It is not part of the browser bundle. See `worker/README.md` for the
deployment steps. Changing the Worker requires a redeploy in the Cloudflare
dashboard; it does not deploy from git.

## Syncing into bebendesign.com

The site's repository is still named `beben.design`.

The website vendors `sprite.js` and `sprite.css` under `docs/assets`. The two
files here are canonical. From this repository:

```bash
tools/sync-to-site.sh /path/to/beben.design 8.0
```

The script copies both files and updates the version query string in the site's
HTML and templates. Review and test the site afterwards.

## Project layout

```text
sprite.js                 widget, controller, offline dialogue engine
sprite.css                body rig, widget chrome, responsive and motion rules
index.html                home page
workbench.html            character workbench
demo/script.js            Sprite's script for both pages
demo/playground.js        workbench logic
demo/fonts/               IBM Plex Mono for the demo
design/figma/             source exports and token notes
worker/sprite-proxy.js    Cloudflare Worker
tools/sync-to-site.sh     vendoring helper
```

## License

MIT. See `LICENSE`.
