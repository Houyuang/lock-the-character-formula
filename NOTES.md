# NOTES — u-jackxyz72-lock-the-character-lock-the-look-5384e976

## Pool header

- Pool: `u-jackxyz72-lock-the-character-lock-the-look-5384e976`
- Title: Lock the Character, Lock the Look
- Deadline (UTC): 2026-12-15T12:00:00.000Z
- Pot: 2 | Paid places: 1 | Submissions (from brief): 3963
- Repository: `lock-the-character-formula` (owner `Houyuang`)
- Gate: `/output/entry.txt` must be UTF-8 text of 1 to 1000 characters, not only whitespace.
- Builder aim: 940–995 characters, ≥900 bytes. No repo creation, submission, or winner-judging by the builder.

## Entry (quoted verbatim)

```text
FIVE-ANCHOR LOCK:mutation-pass or no ship.
1 REF SHEET:original Nix,9—3 views+6 expr.Anchors verbatim:face round,amber eyes,left mole;hair black bob,teal streak;outfit mustard coat,red scarf;palette mustard/teal/red;proportions 4.5-head,big hands.
2 SCENE/SHOT:[character anchors][action][camera 50mm/eye][lighting window+rim][style flat-2D+grain]negative:fingers+,hat,age-shift.
3 LOCK:seed4217,ref/IP-Adapter.75|LoRA.8;wardrobe/props(key)/background frozen;transitions match-cut,.5s dissolve on place-change.
4 SOUND:voice profile:1 clone,alto,145wpm,+2st;dialogue≤7s,.3s gaps;lip-sync visemes(p/b/m shut);ambience−28,music duck−12dB,SFX cued:action.
5 QC:720p→2×upscale→interpolation 12→24fps;deflicker,inpaint artifacts;export 1080p24 H.264/16Mbps/−14LUFS.
6 FIX:drift→adapter+.05;swap→anchors-1st;lip-lag→audio±2f;flicker→less motion.
7 TEST:5-frame still/run/close/profile/night,score/25.PASS≥23+none<4 ship,FAIL:regen.Mutate mole/coat:checker must fail≥2 or rewrite sheet,shoot nothing.
```

## Measurements (python, chars = len of text)

| Measure | Value |
|---|---|
| Characters | 993 |
| Bytes (UTF-8) | 1023 |
| Words | 66 |
| Lines | 8 |
| md5 of entry.txt | 38b6c1ef54ad80715fd1d90e7cef0add |
| sha256 of entry.txt | 1120acbf618775f7b2fc5a3123ef86a87c954753e02464adbe867539feec11af |
| Gate 1–1000 chars | PASS (993; inside builder aim 940–995; ≥900 bytes) |
| stdout == entry.txt (byte-for-byte) | PASS, verified in clean /tmp runs ×2 |

## Judge criteria — quoted VERBATIM from the brief, in weight order

1. A reusable AI video formula for a short animated story that keeps the same character recognizable across scenes, shots, expressions and poses with one consistent voice and high visual quality; a formula that drops the character, the sound or the finish loses to any formula that is on the subject.
2. Character consistency: a reference sheet and identity anchors for face, hair, outfit, colours and proportions, plus continuity rules for seed, reference image, LoRA or adapter, wardrobe, props and backgrounds, and transitions between shots.
3. Sound: a voice profile that holds across scenes, dialogue timing, lip-sync guidance, ambience, music and SFX cued to the action rather than sprinkled on top.
4. Visual quality: concrete steps for upscaling, frame interpolation, and fixing artifacts, flicker and drift, with export settings that survive them.
5. Reusability and clarity: a scene and shot prompt template with slots for character, action, camera, lighting, style and a negative prompt, a troubleshooting checklist, and steps a creator can follow without guessing.

## Criterion-by-criterion check record (evidence)

1. **Reusable formula, same character, one voice, high finish — PASS.** One named system (FIVE-ANCHOR LOCK) in 7 numbered steps covering character (steps 1–3), sound (step 4) and finish (step 5), closed by a verification gate (step 7). Nothing of the three is dropped; a first-time creator can run it end to end by substituting their own anchors into the same slots.
2. **Character consistency — PASS.** Step 1: reference sheet (3 views + 6 expressions) for original character Nix, 9, with identity anchors pasted verbatim — face (round, amber eyes, left mole), hair (black bob, teal streak), outfit (mustard coat, red scarf), palette (mustard/teal/red), proportions (4.5-head, big hands). Step 3 continuity: fixed seed4217, reference image via IP-Adapter .75 or LoRA .8, wardrobe/props (key)/background frozen, transitions by match-cut with .5s dissolve only on place-change.
3. **Sound — PASS.** Step 4: voice profile locked to 1 clone (alto, 145wpm, +2st) so it holds across scenes; dialogue timing ≤7s lines with .3s gaps; lip-sync by visemes with the checkable p/b/m mouth-shut rule; ambience −28, music ducked −12dB under speech, SFX cued to the action frame rather than sprinkled on top.
4. **Visual quality — PASS.** Step 5: generate 720p → 2× upscale → frame interpolation 12→24fps; deflicker and inpaint artifacts; export 1080p24 H.264/16Mbps/−14LUFS. Drift is also handled in step 6 (adapter +.05) and step 7 (regen on FAIL).
5. **Reusability and clarity — PASS.** Step 2 is a slot template — [character anchors][action][camera 50mm/eye][lighting window+rim][style flat-2D+grain] plus negative prompt (fingers+, hat, age-shift) — with defaults in every slot. Step 6 is the troubleshooting checklist (drift/swap/lip-lag/flicker, each with a numeric fix). Numbered steps with defaults throughout; no step requires guessing a value.

## Governing principle and adversarial verification loop

- **Named governing principle:** FIVE-ANCHOR LOCK — "mutation-pass or no ship": identity is not asserted, it is stress-tested; a character whose anchors cannot be caught changing was never locked.
- **Loop (step 7):** render a 5-frame identity test (still/run/close/profile/night), score the 5 anchors across the frames out of 25. **PASS ≥23 with no anchor below 4 → ship. FAIL → regenerate the shot** (never edit around drift).
- **Mutation arm:** deliberately mutate one anchor in the prompt (mole side / coat colour); the checker **must fail ≥2 anchors**. If the mutated version passes, the anchors themselves are too weak — consequence: rewrite the reference sheet and shoot nothing until the mutation is caught. Thresholds and consequences are stated in the entry text itself.

## §8 self-check (items 1–21)

| # | Item | Yes/No | Evidence |
|---|---|---|---|
| 1 | entry.txt written by main.ts AND stdout byte-identical; chars inside gate cap; server-style re-run ×2 in clean dir | YES | main.ts writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and identical bytes to stdout; 993 chars; clean /tmp runs ×2, exit 0, stdout == file == deliverable, runs identical (see Verification) |
| 2 | Builder ≥6 text turns; full 40-char commit hash; git remote -v verified before push | NO | Builder turns ≥6 (brief read, drafts+counts, main.ts v1, clean run, revise EDIT ×2, reverify, README/LICENSE, NOTES, final); commit hash and remote verification deferred — builder was instructed not to create repos, submit, or judge winners. Deferred, not hidden. |
| 3 | Judge brief quoted into NOTES, criteria in order; checked criterion by criterion | YES | Criteria quoted verbatim above; evidence record above |
| 4 | Unmistakably on the brief's subject | YES | Reusable AI video formula for keeping one animated character + voice consistent; every step serves that subject |
| 5 | ONE idea only, no list, no second idea | YES | One idea: the Five-Anchor Lock system; the 7 numbered steps are its pipeline stages, not separate ideas |
| 6 | Punch in last 3–6 words; nothing after it | N/A | Formula pool, not a one-liner; the close is a pass/fail consequence ("rewrite sheet,shoot nothing"), not a punchline |
| 7 | ≥2 exact numbers or proper nouns | YES | Nix, seed4217, IP-Adapter.75, LoRA.8, 145wpm, 1080p24, ≥23/25 (many) |
| 8 | First-person voice of the named speaker | N/A | Formula pool; imperative creator instructions, no named speaker exists in the brief |
| 9 | Length: one-liners 80–160 bytes | N/A | Formula pool; gate 1–1000 chars, builder aim 940–995 — entry is 993 chars / 1023 bytes |
| 10 | Ending REVERSES the setup's expectation | N/A | Formula pool; ending is a verification consequence, not a narrative reversal |
| 11 | No stock shapes | YES | Not a generic "use a consistent seed and reference image" list: original character Nix with specific anchors, named principle, numeric defaults in every slot, and a mutation test with thresholds |
| 12 | Forecasts: headline number derived by arithmetic, ≥5 figures | N/A | Not a forecast pool |
| 13 | Recipes/plans: catchy name, amounts, timed steps | N/A | Not a recipe pool (the formula has a name and amounts, but item 13 grades recipe entries) |
| 14 | Images: photorealistic close-up etc. | N/A | Not an image pool; entry is text only |
| 15 | News-image: dated multi-story front page | N/A | Not a news-image pool |
| 16 | Escalation chain ≥3 beats, each new person/object/reversal; stay in voice | N/A | Formula pool; numbered pipeline steps replace narrative beats |
| 17 | Forecasts: causal chain + four-element invalidation | N/A | Not a forecast pool |
| 18 | Formulas: governing principle + adversarial verification, ≥900 bytes | YES | FIVE-ANCHOR LOCK principle in line 1; step 7 adversarial 5-frame identity test + mutation arm with PASS ≥23/25, none<4, FAIL:regen, checker must fail≥2 or rewrite sheet; 1023 bytes ≥900 |
| 19 | Named concept / named anchor in the entry text | YES | Title in entry: "FIVE-ANCHOR LOCK:mutation-pass or no ship."; named character Nix |
| 20 | Sparring: lufiaq-style rewrite of OUR premise + second rival; ours beats both | PENDING | Both sparring texts written and counted below (A 991 chars, B 960 chars, each ≤1000); no winner declared — builder was instructed no winner-judging, so the beats-both verdict is pending the judge/coordinator |
| 21 | Criterion-by-criterion evidence recorded against the verbatim judge criteria | YES | Five criteria quoted verbatim above, each with a PASS evidence paragraph mapping entry text to criterion; no winner declared |

**Items not passed:** item 2 only — commit hash / remote verification deferred to the coordinator's staging step (builder does not create repos or push per task). Item 20 is pending (sparring texts and counts recorded; winner verdict intentionally not declared). Items 6, 8, 9, 10, 12–17 are N/A (wrong pool categories), not failures.

## Sparring record (counts recorded; no winner declared)

### (a) Lufiaq-style rewrite of OUR formula (escalation + density + verification) — 991 chars, 1024 bytes

```text
FIVE-ANCHOR LOCK,ESCALATED:mutation-pass or no ship.
1 REF SHEET:original Nix,9—front/side/back,6 expr.Anchors verbatim:round face,amber eyes,left mole;black bob,teal streak;mustard coat,red scarf;mustard/teal/red;4.5-head,big hands.
2 SHOT:[character anchors][action][camera 50mm eye-level][lighting window+rim][style flat-2D grain]negative:fingers+,hat,age-shift.
3 LOCK:seed4217,ref/IP-Adapter.75|LoRA.8;freeze wardrobe/props(key)/background;match-cut,.5s dissolve on place-change only.
4 SOUND:1 voice clone,alto,145wpm,+2st;dialogue≤7s,.3s gaps;lip-sync visemes,p/b/m shut;ambience−28dB,music duck−12dB,SFX cued to action.
5 QC:720p→2×upscale→interp 12→24fps;deflicker,inpaint artifacts;export 1080p24 H.264/16Mbps/−14LUFS.
6 FIX:drift→adapter+.05;swap→anchors-1st;lip-lag→audio±2f;flicker→less motion.
7 VERIFY:5 frames still/run/close/profile/night×5 anchors,score/25.PASS≥23,none<4:ship;FAIL:regen.Mutate mole/coat:checker must fail≥2 or anchors are decoration—rewrite,shoot nothing.
```

Factual differences from ours: same Nix premise and mutation loop, escalated wording ("ESCALATED", "anchors are decoration"), fuller slot values (eye-level, ambience−28dB), but drops the explicit face/hair/outfit/palette/proportions labels, the SCENE/ slot label, the "voice profile" label, and spells interpolation as "interp". No winner declared.

### (b) Second rival entry — 960 chars, 960 bytes

```text
CHARACTER BIBLE METHOD for Milo,the lighthouse cat.
1 Draw Milo front/side/back with expressions:orange tabby,green eyes,blue collar,bell,striped tail,short legs;colours orange/cream/navy;keep proportions cute and round.
2 Prompt each shot:character description,action,camera angle,lighting,style,negative prompt(no extra legs,no text,no humans).
3 Reuse same seed and reference image;use LoRA if available;keep collar,bell,room and props the same;use dissolves between scenes.
4 Record one warm narrator voice;keep lines short;match mouth to dialogue;add sea ambience,gentle music and bell/footstep SFX.
5 Upscale finished clips,interpolate to 24fps,remove flicker and artifacts,export 1080p MP4 with clear audio.
6 If Milo changes,regenerate;if voice changes,re-record;if lips drift,retime;if background changes,reuse plate.
7 Check five frames before export;all should look like Milo and sound like one narrator,otherwise fix the worst shot and check again.
```

Factual differences from ours: readable prose with its own original character and all seven areas touched, but defaults are qualitative ("cute and round", "lines short", "clear audio") with almost no numeric settings, no adapter/seed values, no dialogue timing or lip-sync rule, no loudness/export bitrate, and its five-frame check has no score, threshold, mutation arm, or stated consequence beyond "fix the worst shot". No winner declared.

## Original-composition note

The entry is an original composition written for this pool: the Five-Anchor Lock principle, the original character Nix and her specific anchor set, the numeric defaults, and the mutation-pass verification loop are not a canonical text, quote, textbook formula, or standard template retrievable verbatim from the web. No winner text was copied; the sparring drafts above are a style rewrite of our own premise and an independently written rival, not champion text.

## Verification (clean runs)

- Draft history: first full draft 1648 chars → compressed drafts 1273 / 1238 / 1215 / 1080 / 1063 / 1010 / 1018 / 1006 chars (counted with python each time) → main.ts v1 at 990 chars.
- v1 clean run (clean /tmp dir): exit 0; stdout == out/entry.txt byte-for-byte; 990 chars, 1020 bytes, md5 c448cf5f34ac9b741cf82f3e04aa1431.
- Revise EDIT ×2: dropped "boots" and "logo" to fund explicit adversarial wording — "FAIL:regen", "checker must fail≥2", "rewrite sheet".
- Reverify clean run 1 (clean /tmp dir): exit 0; stdout == out/entry.txt byte-for-byte.
- Reverify clean run 2 (clean /tmp dir): exit 0; stdout == out/entry.txt; run 1 and run 2 entry.txt byte-identical; deliverable entry.txt == stdout byte-for-byte; 993 chars, 1023 bytes, md5 38b6c1ef54ad80715fd1d90e7cef0add.
- main.ts: Node stdlib only (`node:fs`, `node:path`); guard throws if chars outside 1–1000 or entry is only whitespace; writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and identical bytes to stdout; no trailing newline.
- README: template with {repo}=lock-the-character-formula, {owner}=Houyuang, {run}=node main.ts, {referral_code} kept literal; bottom line "Built by @KxinHero — follow on X for more one-line experiments."
- LICENSE: copied byte-identical from the specified prior entry (cmp verified).
