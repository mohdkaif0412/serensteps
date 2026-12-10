/**
 * Writes every illustrated scene as a standalone SVG, with the theme tokens
 * resolved to their colours, into design-audit/illustrations/.
 *
 *   npx tsx --tsconfig scripts/tsconfig.json scripts/render-illustrations.tsx
 *
 * The journal covers in public/images/covers/*.jpg are these SVGs rasterised
 * at 1600 × 1067 (any headless browser screenshot will do). Regenerate them
 * after changing a scene in src/components/illustrations/Scenes.tsx.
 */
import fs from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import {
  CoverScene,
  CouplesScene,
  IndividualScene,
  RoomScene,
  TeensScene,
  WindowScene,
  type CoverMotif,
} from "@/components/illustrations/Scenes";

const root = process.cwd();
const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
const tokens = Object.fromEntries(
  [...css.matchAll(/--(color-[a-z-]+):\s*(#[0-9a-fA-F]{3,8})/g)].map((m) => [m[1], m[2]]),
);
const resolve = (svg: string) =>
  svg
    .replace(/var\(--(color-[a-z-]+)\)/g, (_, name: string) => tokens[name] ?? "#000")
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');

const out = path.join(root, "design-audit/illustrations");
fs.mkdirSync(out, { recursive: true });

const scenes = {
  window: <WindowScene />,
  room: <RoomScene />,
  teens: <TeensScene />,
  individual: <IndividualScene />,
  couples: <CouplesScene />,
} as const;
for (const [name, node] of Object.entries(scenes)) {
  fs.writeFileSync(path.join(out, `${name}.svg`), resolve(renderToStaticMarkup(node)));
}

const motifs: CoverMotif[] = [
  "anxiety",
  "relationships",
  "parenting-teens",
  "students-exams",
  "career",
  "grief",
  "workplace-burnout",
  "getting-started",
  "reflection",
];
for (const motif of motifs) {
  fs.writeFileSync(
    path.join(out, `cover-${motif}.svg`),
    resolve(renderToStaticMarkup(<CoverScene motif={motif} />)),
  );
}
console.log(`Wrote ${Object.keys(scenes).length + motifs.length} SVGs to ${path.relative(root, out)}/`);
