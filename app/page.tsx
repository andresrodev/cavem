"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from "recharts";
import { Stats } from "../components/Stats/Stats";
import SideBarMenu from "./components/SideBarMenu/SideBarMenu";

type Cavem = any;

export default function Page() {
  const [data, setData] = useState<Cavem | null>(null);
  // menu state moved to SideBarMenu component

  // Paleta de colores
  const COLORS = [
    "#2563eb", // azul
    "#f59e42", // naranja
    "#10b981", // verde
    "#f43f5e", // rojo
    "#6366f1", // indigo
    "#eab308", // amarillo
    "#14b8a6", // teal
    "#a21caf", // púrpura
    "#f472b6", // rosa
    "#64748b"  // gris
  ];

  useEffect(() => {
    fetch("/api/cavem")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) return <div className="p-6">Cargando datos...</div>;

  const tiposNuevos: Record<string, number> = (data.nuevos?.por_tipo as Record<string, number>) || {};
  const tiposArray = Object.keys(tiposNuevos).map((k) => ({ tipo: k, unidades: tiposNuevos[k] }));
  const totalNuevos = Object.values(tiposNuevos).reduce((a: number, b: number) => a + (Number(b) || 0), 0);

  const marcasTop = (data.nuevos?.top_marcas || []).slice(0, 10).map((m: any) => ({ name: m.marca, unidades: m.unidades }));

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">C</span>
          <span className="text-2xl font-bold text-gray-800 tracking-tight">CAVEM Dashboard</span>
        </div>

        <div className="flex items-center gap-4">
          <SideBarMenu />
          <span className="hidden sm:inline text-sm text-gray-500">{data.mes}</span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 p-6 max-w-6xl mx-auto w-full">
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-2 text-gray-700">Distribución por tipo — Livianos y Medianos (Nuevos)</h2>
           

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-6">
            <Stats total={totalNuevos} />
            <Stats total={totalNuevos} title="Diferencia" />
            <Stats total={totalNuevos} title="Variación" />
          </div>
          


          <div className="rounded-lg bg-white shadow p-4" style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tiposArray}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tipo" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="unidades">
                  {tiposArray.map((entry: any, index: number) => (
                    <Cell key={`cell-tipo-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2 text-gray-700">Top 10 Marcas — Inscripciones (Nuevos)</h2>
          <div className="rounded-lg bg-white shadow p-4" style={{ height: 420 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marcasTop} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={140} />
                <Tooltip />
                <Bar dataKey="unidades">
                  {marcasTop.map((entry: any, index: number) => (
                    <Cell key={`cell-marca-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-8 py-4 px-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} CAVEM. Todos los derechos reservados.
      </footer>
    </div>
  );
}