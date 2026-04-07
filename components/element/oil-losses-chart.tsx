/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts"
import Papa from "papaparse"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"
import { useOilLossesStore } from "@/store/oil-losses"
import { Button } from "../ui/button"
import { useRef } from "react"

const defaultData = [
  { date: "2026-04-01", value: 0, standard: 0 },
  { date: "2026-04-02", value: 0, standard: 0 },
  { date: "2026-04-03", value: 0, standard: 0 },
  { date: "2026-04-04", value: 0, standard: 0 },
  { date: "2026-04-05", value: 0, standard: 0 },
  { date: "2026-04-06", value: 0, standard: 0 },
  { date: "2026-04-07", value: 0, standard: 0 },
  { date: "2026-04-08", value: 0, standard: 0 },
  { date: "2026-04-09", value: 0, standard: 0 },
  { date: "2026-04-10", value: 0, standard: 0 },
  { date: "2026-04-11", value: 0, standard: 0 },
  { date: "2026-04-12", value: 0, standard: 0 },
  { date: "2026-04-13", value: 0, standard: 0 },
  { date: "2026-04-14", value: 0, standard: 0 },
  { date: "2026-04-15", value: 0, standard: 0 },
  { date: "2026-04-16", value: 0, standard: 0 },
  { date: "2026-04-17", value: 0, standard: 0 },
  { date: "2026-04-18", value: 0, standard: 0 },
  { date: "2026-04-19", value: 0, standard: 0 },
  { date: "2026-04-20", value: 0, standard: 0 },
  { date: "2026-04-21", value: 0, standard: 0 },
  { date: "2026-04-22", value: 0, standard: 0 },
  { date: "2026-04-23", value: 0, standard: 0 },
  { date: "2026-04-24", value: 0, standard: 0 },
  { date: "2026-04-25", value: 0, standard: 0 },
  { date: "2026-04-26", value: 0, standard: 0 },
  { date: "2026-04-27", value: 0, standard: 0 },
  { date: "2026-04-28", value: 0, standard: 0 },
  { date: "2026-04-29", value: 0, standard: 0 },
  { date: "2026-04-30", value: 0, standard: 0 },
]

function transformCSV(data: any[]) {
  return data.map((row) => {
    const newRow: any = {}

    Object.keys(row).forEach((key) => {
      if (key === "date") {
        newRow[key] = row[key]
      } else {
        newRow[key] = Number(row[key])
      }
    })

    return newRow
  })
}

export default function OilLossesChart() {
  const {
    dataCsv,
    hasHydrated,
    monthLabel,
    maxYValue,
    setDataCsv,
    setMaxYValue,
    setMonthLabel,
  } = useOilLossesStore()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const keys = Object.keys(defaultData[0]).filter((key) => key !== "date")
  const chartConfig = {
    value: {
      label: "Oil Losses",
      color: "var(--chart-2)",
    },
  } satisfies ChartConfig

  const handleCSVUpload = (file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: any) => {
        const raw = results.data as any[]

        // 🔥 transform data
        const cleaned = raw.map((row) => ({
          date: row.date,
          value: Number(row.value),
          standard: Number(row.standard),
        }))

        setDataCsv(cleaned)

        // 🔥 extract month label
        if (cleaned.length > 0) {
          const firstDate = new Date(cleaned[0].date)

          const label = firstDate.toLocaleDateString("en-GB", {
            month: "long",
            year: "numeric",
          })

          setMonthLabel(label)
        }
      },
    })
  }

  function downloadCSVTemplate() {
    const DEFAULT_STANDARD = "1"

    const csvContent = [
      ["date", "value", "standard"],
      ...defaultData.map((item) => [item.date, "0", DEFAULT_STANDARD]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")

    link.href = URL.createObjectURL(blob)
    link.download = "oil-losses-template.csv"
    link.click()
  }

  function reset() {
    setDataCsv(defaultData)
    setMonthLabel("")
    setMaxYValue("2")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const standardValue = dataCsv[0]?.standard

  if (!hasHydrated) return null

  return (
    <div className="w-full xl:max-w-[70dvw]">
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div>
            <CardTitle>OIL LOSSES</CardTitle>
            <CardDescription className="flex items-center justify-between">
              {monthLabel || "No data uploaded"}
            </CardDescription>
          </div>
          <div className="flex items-end gap-2">
            <Field className="w-max">
              <FieldLabel htmlFor="csv">Upload data</FieldLabel>
              <Input
                ref={fileInputRef}
                id="csv"
                type="file"
                accept=".csv"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleCSVUpload(e.target.files[0])
                  }
                }}
              />
            </Field>
            <Field className="w-max">
              <FieldLabel htmlFor="input-field-max-y">
                Max Total Oil Losses Value (%)
              </FieldLabel>
              <Input
                id="input-field-max-y"
                type="text"
                placeholder="0"
                value={maxYValue}
                onChange={(e) => setMaxYValue(e.target.value)}
              />
            </Field>
            <Button onClick={downloadCSVTemplate}>Download Template</Button>
            <Button variant="destructive" onClick={reset}>
              Reset
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <LineChart
              accessibilityLayer
              data={dataCsv.length ? dataCsv : transformCSV(defaultData)}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              {/* X Axis */}
              <XAxis
                dataKey="date"
                interval={0}
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-GB", {
                    day: "numeric",
                  })
                }
                label={{
                  value: "Date",
                  position: "insideBottomRight",
                  offset: 0,
                }}
              />
              {/* Y Axis */}
              <YAxis
                domain={[0, Number(maxYValue)]}
                tickFormatter={(v) => `${v}%`}
                label={{
                  value: "Total oil losses",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              {/* Standard Line (IMPORTANT 🔥) */}
              <ReferenceLine
                y={Number(standardValue)}
                strokeWidth={2}
                stroke="var(--destructive)"
                strokeDasharray="3 3"
                label={{
                  value: `Standard: ${standardValue}%`,
                  position: "top",
                  offset: 10,
                }}
              />
              {/* Actual Data Line */}
              {keys.map((key) => (
                <Line
                  key={key}
                  dataKey={key}
                  stroke={`var(--color-${key})`}
                  strokeWidth={2}
                  type="monotone"
                  dot
                />
              ))}
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
