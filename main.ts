import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = `FIVE-ANCHOR LOCK:mutation-pass or no ship.
1 REF SHEET:original Nix,9—3 views+6 expr.Anchors verbatim:face round,amber eyes,left mole;hair black bob,teal streak;outfit mustard coat,red scarf;palette mustard/teal/red;proportions 4.5-head,big hands.
2 SCENE/SHOT:[character anchors][action][camera 50mm/eye][lighting window+rim][style flat-2D+grain]negative:fingers+,hat,age-shift.
3 LOCK:seed4217,ref/IP-Adapter.75|LoRA.8;wardrobe/props(key)/background frozen;transitions match-cut,.5s dissolve on place-change.
4 SOUND:voice profile:1 clone,alto,145wpm,+2st;dialogue≤7s,.3s gaps;lip-sync visemes(p/b/m shut);ambience−28,music duck−12dB,SFX cued:action.
5 QC:720p→2×upscale→interpolation 12→24fps;deflicker,inpaint artifacts;export 1080p24 H.264/16Mbps/−14LUFS.
6 FIX:drift→adapter+.05;swap→anchors-1st;lip-lag→audio±2f;flicker→less motion.
7 TEST:5-frame still/run/close/profile/night,score/25.PASS≥23+none<4 ship,FAIL:regen.Mutate mole/coat:checker must fail≥2 or rewrite sheet,shoot nothing.`;

const chars = [...entry].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry length ${chars} outside gate 1-1000`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
