export type Punto = { y: number; metros: number };

/** Metros en una posición de la página, interpolando entre puntos ordenados por `y`. */
export function metrosEn(y: number, puntos: readonly Punto[]): number {
  let anterior: Punto | undefined;
  for (const punto of puntos) {
    if (y <= punto.y) {
      if (!anterior) return punto.metros;
      const avance = (y - anterior.y) / (punto.y - anterior.y);
      return anterior.metros + (punto.metros - anterior.metros) * avance;
    }
    anterior = punto;
  }
  return anterior?.metros ?? 0;
}
