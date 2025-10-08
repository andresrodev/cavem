import React from "react";
import Image from 'next/image'

export default function AboutPage() {
    return (
        <main className="flex-1 px-6 max-w-6xl mx-auto w-full">
              <div className="w-3/4 bg-yellow-500 text-white shadow p-4 mb-4 rounded-bl-3xl rounded-tr-3xl">
                <h1 className="text-2xl pl-10 font-bold">Septiembre 2025</h1>
            </div>
            <br />
            <div className="flex items-start gap-6 bg-white shadow p-6 rounded-2xl">
                <div className="w-2/3 flex justify-start items-start">
                    <Image
                        src="/images/side-car-banner.png"
                        alt="Banner lateral"
                        width={650}
                        height={400}
                        className="rounded-xl shadow-md max-w-full h-auto object-contain"
                    />
                </div>

                <div className="w-1/3">
                    <p className="text-gray-600">
                        En Septiembre se comercializaron un total
                        de <span className="font-bold">118.704</span> unidades. Cifra que representa
                        un crecimiento del <span className="text-blue-800 font-bold">15%</span> en comparación a
                        Septiembre de 2024.
                        <br />
                        <br />
                        Los vehículos livianos y medianos nuevos
                        comercializaron <span className="font-bold">32.270</span> unidades, con un alza
                        del <span className="text-blue-800 font-bold">24,3%</span> sobre el noveno mes del 2024.
                        <br />
                        <br />
                        Por su parte en el mercado de camiones cero
                        kilómetros, se inscribieron <span className="font-bold">1.251</span> unidades y
                        presentó una variación positiva de <span className="text-blue-800 font-bold">8,7%</span> en
                        comparación de Septiembre del año pasado.
                        <br />
                        <br />
                        El mercado de vehículos livianos y medianos
                        usados aumentó en este periodo, transfiriéndose
                        <span className="font-bold"> 81.838</span> unidades, lo que corresponde a un
                        crecimiento del <span className="text-blue-800 font-bold">12%</span>, en referencia a mismo mes
                        de 2024.
                        <br />
                        <br />
                        Por ultimo en el mercado de camiones de
                        segunda mano, se trasfirieron <span className="font-bold">3.345</span> unidades
                        con un alza del <span className="text-blue-800 font-bold">10%</span>, en relación al mimo mes
                        del año anterior.
                    </p>
                </div>
            </div>
        </main>
    );
}
