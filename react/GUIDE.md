# React in 5 Minutes: production rules (from Episode 1, approved by the channel owner)

Reference episode: react/ep01-components-props-lists/ (script.json, src/scenes.js, src/core/rk.js, tools/voice_fix.py). Copy that folder as the starting project for every new episode and read scenes.js fully first.

## Voice (approved: "Voice 5")
- script.json: voice am_fenrir, speed 0.95, lead 0.5, outro 1.6, gap 0.45, music "bed", handle "@codingtrickes".
- ALWAYS generate narration with tools/voice_fix.py (NOT the skill's voice.py): it phonemizes and merges acronyms so they sound the way developers say them. Then the skill's words.py (Whisper fallback timing is fine).
- Pronunciation rules (owner was strict about this): write acronyms in CAPITALS so they are said smoothly as one word: NPM, JSX, CSS, HTML, JS, API, URL. Write "veet" for Vite. Say file names as "Button dot JSX". Never put a hyphen straight after an acronym ("HTML looking", not "HTML-looking"). Hooks: "use State", "use Effect". Check new terms with k.tokenizer.phonemize(...) and add merges to FIX in voice_fix.py if a term sounds spelled out.
- Conversational, human tone: short sentences, "So,", "Now,", small questions ("And those pieces? They're called components."). One idea per sentence.
- Captions: use "caps" to show real spellings (BUTTON.JSX, NPM CREATE VITE, USESTATE, CLASSNAME).

## Length and structure
- 4 to 6 minutes, about 650 to 850 spoken words, 45 to 60 lines (one scene per line).
- Sections (first line of each has "section"): Intro (hook; "today you'll build three things" and name them; "no experience needed") -> Setup (only in Ep 1; later episodes say in one line to continue in the same Vite project) -> 2 to 3 builds, each ending with a visible browser result -> Common mistakes (3 or 4) -> Recap -> next episode teaser (name it from _episodes.md) -> "Subscribe so you don't miss it. See you there."
- Teach accurately (check react.dev). Every code line shown must be real, working code.

## Visuals (same look as Ep 1)
- Code scenes: VS Code-style editor left (x 70, w 930) and browser preview right (x 1040, w 810); code types on the spoken word with soft "tock" sounds; the line being explained is highlighted; the browser updates right after each change (cause and effect).
- Concept scenes: the blue-shirt presenter left, content right of x 560 (RC 1170), chips/cards/bigText.
- Content stays inside y 160 to 900; captions at y 985; section banner top centre; watermark top-left; end card "@codingtrickes / React components in 5 minutes" (src/core/brand.js). Nothing overlaps.
- Reuse src/core/rk.js helpers (editor, browser, terminal, htmlButton, productCard, compBox, arrowTo, ...) and add new ones in the same flat style.

## Viewer code
- Put the exact code shown in react/epNN-<slug>/code/ with a README (how to run with Vite). Verify it builds: npm create vite@latest (react template) in /tmp, copy the files into src/, npm install, npx vite build must succeed.

## Thumbnail
- react/thumbnail-template.html (?ep=N&topics=...), replace the #art block with 2 to 4 UI pieces from the episode; render 1280x720 with headless Chrome (--virtual-time-budget=3000), look at it, save thumbnails/react-epNN-<slug>.jpg.

## Upload
- Title: "<Searchable topic> for Beginners: <A>, <B> and <C> | React in 5 Minutes #N" (under 100 chars).
- Description: 1-2 keyword sentences; blank; "💻 Code from this video: https://github.com/codingtrick/codingtrick-shorts/tree/main/react/epNN-<slug>/code"; "▶ Full series: https://www.youtube.com/playlist?list=PLL5HDdnllji4"; "📚 Learn DSA too: https://www.youtube.com/playlist?list=PLFZCZiHoVYzc"; blank; "Chapters" with one "m:ss Section" per section (from data/lines.json starts, first 0:00); blank; "Next episode: ..."; "New React episode every Tuesday, Friday and Sunday at 6 PM IST. Subscribe @codingtrickes for React and DSA, explained simply."; blank; "#react #reactjs #javascript #webdevelopment #codingtrick".
- 12 to 13 tags, category 27, language en, made for kids false, private + publishAt 18:00 IST of the publish day, playlist PLL5HDdnllji4, custom thumbnail.
