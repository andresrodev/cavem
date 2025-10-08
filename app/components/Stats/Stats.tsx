"use client";
import React from "react";

type Props = {
  total: number;
  title?: string;
};

export function Stats({ total, title = "Total" }: Props) {
    const totalFormatted = new Intl.NumberFormat("es-CL").format(total);
  return (
    <div className="rounded-lg bg-white shadow px-4 py-5 sm:p-6">
      <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
      <dd className="mt-1 text-3xl font-semibold text-gray-900">{totalFormatted}</dd>
    </div>
  );
}

export default Stats;
