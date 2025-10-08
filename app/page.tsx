"use client";
import React, { useEffect, useState } from "react";
import { Dashboard } from "./components/Dashboard/Dashboard";

type Cavem = any;

export default function Page() {
  const [data, setData] = useState<Cavem | null>(null);

  useEffect(() => {
    fetch("/api/cavem")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) return <div className="p-6">Cargando datos...</div>;
  //TODO tipo de data
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Dashboard
        data={data}
      />
    </div>
  );
}