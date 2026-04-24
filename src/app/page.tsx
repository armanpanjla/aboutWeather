"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const LeafMap = dynamic(
  () => import("@/components/layout/Leafmap/page").then((m) => m.LeafMap),
  { ssr: false },
);
export default function Home() {
  const [weather, setWeather] = useState(null);

  // define and type it here
  const handleLocationSelect = async (lat: number, lng: number) => {
    const res = await fetch(`/api/weather?lat=${lat}&lng=${lng}`);
    const data = await res.json();
    setWeather(data);
  };

  return (
    <div>
      <LeafMap onLocationSelect={handleLocationSelect} />
      {weather && <p>Weather here</p>}
    </div>
  );
}
