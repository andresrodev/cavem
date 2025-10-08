import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from "recharts";
import { COLORS } from "../../../lib/constants/colors";
import { toCurrencyCL } from "../../../lib/constants/utils";
import { Stats } from "../Stats/Stats"
import { TypeSale } from "../../../types/TypeSale";

type DashboardProps = {
  data: TypeSale;
};

export const Dashboard = ({ data }: DashboardProps) => {
    const tiposNuevos = (data.nuevos.por_tipo) || {};
    const typeCars = (Object.keys(tiposNuevos) as (keyof typeof tiposNuevos)[]).map((k) => ({
      tipo: k,
      unidades: tiposNuevos[k],
    }));
    const brandsTop = (data.nuevos?.top_marcas || []).slice(0, 10).map((m: any) => ({ name: m.marca, unidades: m.unidades }));

    const lightMedium = data.nuevos.livianos_medianos;
    const totalReference = data.reference.total;
    const difference = lightMedium - totalReference;

  return (
    <main className="flex-1 px-6 max-w-6xl mx-auto w-full">
      <section className="mb-10">
        <div className="w-3/4 bg-blue-700 text-white shadow p-4 mb-4 rounded-bl-3xl rounded-tr-3xl">
          <h1 className="text-2xl pl-10 font-bold">Ventas de livianos y medianos nuevos</h1>
        </div>
        <br />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-6">
          <Stats total={lightMedium} title="Total Septiembre 2025" />
          <Stats total={totalReference} title="Total Septiembre 2024" />
          <Stats total={difference} title="Diferencia" />
        </div>
        <div className="rounded-lg bg-white shadow p-4" style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={typeCars}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tipo" />
              <YAxis />
              <Tooltip formatter={(value: number) => toCurrencyCL(value)} />
              <Bar dataKey="unidades">
                {typeCars.map((entry: any, index: number) => (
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
            <BarChart data={brandsTop} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={140} />
               <Tooltip formatter={(value: number) => toCurrencyCL(value)} />
              <Bar dataKey="unidades">
                {brandsTop.map((entry: any, index: number) => (
                  <Cell key={`cell-marca-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  )
}