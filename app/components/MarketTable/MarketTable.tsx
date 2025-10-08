import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
import { Sale } from "../../../types/Sale";
import { toCurrencyCL } from "../../../lib/constants/utils";

export const MarketTable = ({ data }: { data: Sale[] }) => {
  const groupedData = useMemo(() => {
    if (!data) return [];

    const nuevos = data.filter((d) => d.tipo === "nuevo");
    const usados = data.filter((d) => d.tipo === "usado");
    const global = data.filter((d) => d.tipo === "global");

    const finalData: (Sale | { group: string })[] = [];

    if (nuevos.length) finalData.push({ group: "Nuevos" });
    finalData.push(...nuevos);

    if (usados.length) finalData.push({ group: "Usados" });
    finalData.push(...usados);

    if (global.length) finalData.push({ group: "Global" });
    finalData.push(...global);

    return finalData;
  }, [data]);

  const columns = useMemo(
    () => [
      {
        accessorKey: "segmento",
        header: "Segmento",
        cell: (info: any) => info.getValue(),
      },
      {
        accessorKey: "septiembre2025",
        header: "Septiembre 2025",
        cell: (info: any) => toCurrencyCL(info.getValue()),
      },
      {
        accessorKey: "septiembre2024",
        header: "Septiembre 2024",
        cell: (info: any) => toCurrencyCL(info.getValue()),
      },
      {
        accessorKey: "variacion",
        header: "Variación",
        cell: (info: any) => info.getValue(),
      },
      {
        accessorKey: "acumulado2025",
        header: "Acumulado 2025",
         cell: (info: any) => toCurrencyCL(info.getValue()),
      },
      {
        accessorKey: "acumulado2024",
        header: "Acumulado 2024",
        cell: (info: any) => toCurrencyCL(info.getValue()),
      },
      {
        accessorKey: "variacionAcumulada",
        header: "Variación Acumulada",
        cell: (info: any) => info.getValue(),
      },
    ],
    []
  );

  const table = useReactTable({
    data: groupedData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <main className="flex-1 p-6 max-w-6xl mx-auto w-full">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-blue-500 text-white">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="p-2 border-b">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row, i) => {
            const original = row.original as Sale | { group: string };

            if ("group" in original) {
              const color =
                original.group === "Nuevos"
                  ? "bg-blue-900"
                  : original.group === "Usados"
                  ? "bg-green-700"
                  : "bg-blue-700";

              return (
                <tr key={i}>
                  <td
                    colSpan={table.getAllColumns().length}
                    className={`${color} text-white font-bold p-2`}
                  >
                    {original.group}
                  </td>
                </tr>
              );
            }

            return (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell, index) => (
                  <td
                    key={cell.id}
                    className={`p-2 border-b ${
                      index === 0 ? "bg-blue-50 font-medium" : ""
                    }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
};
