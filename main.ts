import { mkdirSync, writeFileSync } from "node:fs";

const formula = `MARA VENN,34 — FACE LOCK (verbatim): heart-oval face; wide-set almond hazel eyes,gap=1 eye-width; low straight dark brows; short straight nose; fuller lower lip; 3mm mole below LEFT eye; nose freckles; centre-part black bob to jaw; visible pores,no gloss.
STYLE+LIGHT: photoreal editorial,85mm f/2.8,shallow focus,fine grain,low contrast; palette ONLY #1E2A32 #C96F4A #E8DCC8 #7A8B6F; warm 3200K key camera-left 10 o'clock,soft shadow right,thin bone rim on right hair.
TEMPLATE:"[FACE]+[STYLE+LIGHT],[SCENE=dawn market],[POSE=3/4,chin level,eyes to lens],[WARDROBE=bone linen shirt],[CAMERA=85mm waist-up]. Neg:other woman,mole right,blue/neon,plastic skin,extra fingers,text."
SCENES (swap SCENE only):1 dawn market,terracotta awning. 2 rain tram,teal reflections. 3 rooftop greenhouse,sage leaves. Same mole/bob/key/rim/palette.
CHECK any NO=regen seed only,never edit locks: mole left? eye-gap=1? brows straight? key left/shadow right? 4 hex only? pores+grain? 5 fingers? Recast=FACE only.`;

// Gate self-check: 1-1000 UTF-8 chars including the trailing newline.
const out = formula + "\n";
if ([...out].length < 1 || [...out].length > 1000 || !out.trim()) {
  throw new Error("entry.txt would fail the 1-1000 character gate");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", out, "utf8");
