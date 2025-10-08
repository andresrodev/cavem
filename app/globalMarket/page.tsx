"use client";
import React from "react";
import { PieChartSales } from "../components/PieChartSales/PieChartSales";
import { COLORS } from "../../lib/constants/colors";
import { MarketTable } from "../components/MarketTable/MarketTable";
import { MarketTableData } from "../../lib/constants/marketTable";

const GREEN = [COLORS[2], COLORS[10]];
const BLUE = [COLORS[0], COLORS[10]];

export default function GlobalMarket() {


    return (
        <main className="flex-1 px-6 max-w-6xl mx-auto w-full">
            <div className="w-3/4 bg-red-500 text-white shadow p-4 mb-4 rounded-bl-3xl rounded-tr-3xl">
                <h1 className="text-2xl pl-10 font-bold">Mercado Global</h1>
            </div>
            <MarketTable data={MarketTableData} />
            <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
                <div className="rounded-lg bg-white shadow">
                    <div className="rounded-tl-lg rounded-tr-lg text-center p-4 bg-blue-500 text-white">
                        Livianos y Medianos Nuevos
                    </div>
                    <div className="flex justify-center items-center p-4">
                        <PieChartSales percent="27,19" color={BLUE} />
                    </div>
                </div>
                <div className="rounded-lg bg-white shadow">
                    <div className="rounded-tl-lg rounded-tr-lg text-center p-4 bg-green-700 text-white">
                        Livianos y Medianos Usados
                    </div>
                    <div className="flex justify-center items-center p-4">
                        <PieChartSales percent="68,94" color={GREEN} />
                    </div>
                </div>
                <div className="rounded-lg bg-white shadow">
                    <div className="rounded-tl-lg rounded-tr-lg text-center p-4 bg-blue-500 text-white">
                        Camiones Nuevos
                    </div>
                    <div className="flex justify-center items-center p-4">
                        <PieChartSales percent="1,05" color={BLUE} />
                    </div>
                </div>
                <div className="rounded-lg bg-white shadow">
                    <div className="rounded-tl-lg rounded-tr-lg text-center p-4 bg-green-700 text-white">
                        Camiones Usados
                    </div>
                    <div className="flex justify-center items-center p-4">
                        <PieChartSales percent="2,82" color={GREEN} />
                    </div>
                </div>
            </section>
        </main>)
}