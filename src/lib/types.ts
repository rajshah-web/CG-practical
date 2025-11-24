export type ChartType = "line" | "pie" | "bar";

export interface DataPoint {
  name: string;
  value: number;
}

export interface Labels {
  title: string;
  xAxis: string;
  yAxis: string;
}
