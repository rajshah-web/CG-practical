"use client";

import { useState } from "react";
import type { ChartType, DataPoint, Labels } from "@/lib/types";
import ControlsPanel from "@/components/controls-panel";
import ChartRenderer from "@/components/chart-renderer";
import { AreaChart } from "lucide-react";

const initialData: DataPoint[] = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 2000 },
  { name: "Apr", value: 2780 },
  { name: "May", value: 1890 },
  { name: "Jun", value: 2390 },
];

const initialLabels: Labels = {
  title: "Company Performance",
  xAxis: "Month",
  yAxis: "Revenue",
};

export default function Home() {
  const [data, setData] = useState<DataPoint[]>(initialData);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [labels, setLabels] = useState<Labels>(initialLabels);

  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 justify-center">
            <AreaChart className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">DataVis Lite</h1>
          </div>
          <p className="mt-2 text-lg text-muted-foreground">
            Create beautiful, simple charts from your data.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 space-y-8 lg:space-y-0">
          <div className="lg:col-span-1">
            <ControlsPanel
              data={data}
              setData={setData}
              chartType={chartType}
              setChartType={setChartType}
              labels={labels}
              setLabels={setLabels}
            />
          </div>

          <div className="lg:col-span-2">
            <ChartRenderer data={data} chartType={chartType} labels={labels} />
          </div>
        </div>
      </div>
      <footer className="text-center mt-12 py-4 text-sm text-muted-foreground">
        <p>
          Built with Next.js, ShadCN, and Recharts. A minimalistic design for
          clear data visualization.
        </p>
      </footer>
    </main>
  );
}
