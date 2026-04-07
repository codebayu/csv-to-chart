"use client"
import OilLossesChart from "@/components/element/oil-losses-chart"
import ThemeToggle from "@/components/element/theme-toggle"

export default function ChartLineMultiple() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 md:py-20">
      <h1 className="mb-10 text-2xl font-bold">Grafik Analisis Produksi</h1>
      <ThemeToggle />
      <OilLossesChart />
    </div>
  )
}
