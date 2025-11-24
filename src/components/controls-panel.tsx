"use client";

import type { Dispatch, SetStateAction } from "react";
import { BarChart, LineChart, PieChart, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { ChartType, DataPoint, Labels } from "@/lib/types";

interface ControlsPanelProps {
  data: DataPoint[];
  setData: Dispatch<SetStateAction<DataPoint[]>>;
  chartType: ChartType;
  setChartType: Dispatch<SetStateAction<ChartType>>;
  labels: Labels;
  setLabels: Dispatch<SetStateAction<Labels>>;
}

export default function ControlsPanel({
  data,
  setData,
  chartType,
  setChartType,
  labels,
  setLabels,
}: ControlsPanelProps) {
  const handleDataChange = (
    index: number,
    field: keyof DataPoint,
    value: string | number
  ) => {
    const newData = [...data];
    if (field === "value") {
      newData[index][field] = Number(value) || 0;
    } else {
      newData[index][field] = value as string;
    }
    setData(newData);
  };

  const addDataPoint = () => {
    setData([
      ...data,
      {
        name: `Item ${data.length + 1}`,
        value: Math.floor(Math.random() * 5000) + 1000,
      },
    ]);
  };

  const removeDataPoint = (index: number) => {
    const newData = data.filter((_, i) => i !== index);
    setData(newData);
  };

  const handleLabelChange = (field: keyof Labels, value: string) => {
    setLabels({ ...labels, [field]: value });
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Chart Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Chart Type</Label>
          <ToggleGroup
            type="single"
            value={chartType}
            onValueChange={(value: ChartType) => value && setChartType(value)}
            className="grid grid-cols-3"
            aria-label="Chart type"
          >
            <ToggleGroupItem value="bar" aria-label="Bar chart">
              <BarChart className="h-5 w-5" />
            </ToggleGroupItem>
            <ToggleGroupItem value="line" aria-label="Line chart">
              <LineChart className="h-5 w-5" />
            </ToggleGroupItem>
            <ToggleGroupItem value="pie" aria-label="Pie chart">
              <PieChart className="h-5 w-5" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="font-medium text-foreground">Labels</h3>
          <div className="space-y-2">
            <Label htmlFor="title">Chart Title</Label>
            <Input
              id="title"
              value={labels.title}
              onChange={(e) => handleLabelChange("title", e.target.value)}
              placeholder="e.g. Monthly Sales"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="xAxis">X-Axis Label</Label>
            <Input
              id="xAxis"
              value={labels.xAxis}
              onChange={(e) => handleLabelChange("xAxis", e.target.value)}
              placeholder="e.g. Month"
              disabled={chartType === "pie"}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="yAxis">Y-Axis Label</Label>
            <Input
              id="yAxis"
              value={labels.yAxis}
              onChange={(e) => handleLabelChange("yAxis", e.target.value)}
              placeholder="e.g. Revenue"
              disabled={chartType === "pie"}
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-foreground">Data Points</h3>
            <Button variant="outline" size="sm" onClick={addDataPoint}>
              <Plus className="mr-2 h-4 w-4" /> Add
            </Button>
          </div>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {data.map((point, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={point.name}
                  onChange={(e) =>
                    handleDataChange(index, "name", e.target.value)
                  }
                  placeholder="Label"
                  aria-label={`Data point ${index + 1} name`}
                />
                <Input
                  type="number"
                  value={point.value}
                  onChange={(e) =>
                    handleDataChange(index, "value", e.target.value)
                  }
                  placeholder="Value"
                  aria-label={`Data point ${index + 1} value`}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeDataPoint(index)}
                  aria-label={`Remove data point ${index + 1}`}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
