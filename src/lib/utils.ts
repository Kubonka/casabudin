import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Level } from "types";

type LevelsStorage = Level[];
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// export function getCellWalls(
//   hWalls: boolean[][],
//   vWalls: boolean[][],
//   row: number,
//   col: number
// ) {
//   return {
//     left: vWalls[row][col],
//     right: vWalls[row][col + 1],
//     top: hWalls[row][col],
//     bottom: hWalls[row + 1][col],
//   };
// }

export function loadLevels(): LevelsStorage {
  const raw = localStorage.getItem("levels");
  if (!raw) return [];
  return JSON.parse(raw) as LevelsStorage;
}
export function saveLevels(levels: LevelsStorage) {
  console.log(levels[0]);
  localStorage.setItem("levels", JSON.stringify(levels));
}
