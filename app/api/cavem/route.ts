import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET() {
  try {
    const jsonPath = path.join(process.cwd(), "public", "data", "cavem-septiembre-2025.json");
    const raw = await fs.promises.readFile(jsonPath, "utf-8");
    const data = JSON.parse(raw);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "No se pudo leer el JSON", details: String(err) }, { status: 500 });
  }
}