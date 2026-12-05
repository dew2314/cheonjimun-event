import { readFile } from "node:fs/promises";
import { join } from "node:path";

const FONT_DIR = join(process.cwd(), "node_modules/pretendard/dist/public/static");

const [semiBold, extraBold] = await Promise.all([
  readFile(join(FONT_DIR, "Pretendard-SemiBold.otf")),
  readFile(join(FONT_DIR, "Pretendard-ExtraBold.otf")),
]);

export const pretendardFonts = [
  { name: "Pretendard", data: semiBold, weight: 600 as const },
  { name: "Pretendard", data: extraBold, weight: 800 as const },
];
