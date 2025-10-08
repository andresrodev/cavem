import { toCurrencyCL } from "../../../lib/constants/utils";

interface StatsProps {
    total: number;
    title?: string;
}
export const Stats = ({ total, title = "Ventas Totales" }: StatsProps) => {
    return (

        <div className="rounded-lg bg-white p-6 shadow-md transition duration-300 hover:shadow-lg">

            <div className="flex items-center justify-between">
                <p className="text-xl font-medium text-gray-500">
                    {title}
                </p>
                <svg
                    className="h-6 w-6 text-indigo-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8c-2.485 0-4.5 2.015-4.5 4.5S9.515 17 12 17s4.5-2.015 4.5-4.5S14.485 8 12 8z"
                    />
                </svg>
            </div>

            <p className="mt-4 text-4xl font-extrabold text-gray-900">
                {toCurrencyCL(total)}
            </p>
            {
                title === "Total Septiembre 2025" ? (<div className="mt-2 flex items-center">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-0.5 text-sm font-medium text-green-800">
                        +24.3%
                    </span>
                    <p className="ml-2 text-sm text-gray-500">
                        desde el año pasado
                    </p>
                </div>) : null
            }
        </div>)
}