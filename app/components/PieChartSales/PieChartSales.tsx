import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { COLORS } from "../../../lib/constants/colors";

type Data = {
    segmento: string;
    septiembre2025: number;
    septiembre2024: number;
    variacion: string;
    acumulado2025: number;
    acumulado2024: number;
    variacionAcumulada: string;
};
const sampleData: Data = {
    segmento: "Livianos y Medianos",
    septiembre2025: 32270,
    septiembre2024: 25970,
    variacion: "24,3%",
    acumulado2025: 234939,
    acumulado2024: 224107,
    variacionAcumulada: "4,8%",
};

interface PieChartSalesProps {
    percent: string;
    color: string[];
}

export const PieChartSales = ({percent, color}: PieChartSalesProps) => {
    const pieData = [
        { name: "Septiembre 2025", value: sampleData.septiembre2025 },
        { name: "Septiembre 2024", value: sampleData.septiembre2024 },
    ];

    return (
        <>
        <ResponsiveContainer width={200} height={200}>
            <PieChart>
                <Pie
                    data={pieData}
                    innerRadius={70}
                    outerRadius={90}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                >
                    {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={color[index % color.length]} />
                    ))}
                </Pie>

                <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={20}
                    fill="#333333" // color del texto
                >
                    {percent}%
                </text>
            </PieChart>
        </ResponsiveContainer>
        </>
    )
}