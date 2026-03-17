import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type Props = {
  data: number[];
  negative?: boolean;
};

function AreaChart({ data, negative }: Props) {
  const lineColor = negative ? "#ef4444" : "#22c55e";

  const options: ApexOptions = {
    chart: {
      type: "area",
      sparkline: { enabled: true },
      animations: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 2,
      colors: [lineColor],
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 90, 100],
      },
    },
    colors: [lineColor], // VERY IMPORTANT
    tooltip: { enabled: false },
  };

  const series = [
    {
      data,
    },
  ];

  return (
    <Chart
      options={options}
      series={series}
      type="area"
      height={40}
      width={"100%"}
    />
  );
}

export default AreaChart;
