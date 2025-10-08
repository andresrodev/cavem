export interface Sale {
  segmento: string;
  septiembre2025: number;
  septiembre2024: number;
  variacion: string;
  acumulado2025: number;
  acumulado2024: number;
  variacionAcumulada: string;
  tipo: "nuevo" | "usado" | "global";
}