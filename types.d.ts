export type Domain = {
  dominio: string;
  nombrePais: string;
};

export type Tile = { a: number; b: string };

export type Grid = Node[][];
export type Edge = {
  wall: boolean;
};
export type Node = {
  row: number;
  col: number;

  up: Edge;
  down: Edge;
  left: Edge;
  right: Edge;

  hasPlayer: boolean;
};
export type Level = {
  grid: Grid;
};

export type Direction = "up" | "down" | "right" | "left";
