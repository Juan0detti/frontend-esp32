import React, { useEffect, useRef } from "react";

export function GaugeChart({
  name,
  warningvalues,
  dangervalues,
  endvalues,
  ticks,
}) {
  const chartRef = useRef(null);

  useEffect(() => {
    // Cargar Google Charts si aún no está cargado,
    const loadGoogleCharts = () => {
      if (window.google && window.google.charts) {
        drawChart();
      } else {
        const script = document.createElement("script");
        script.src = "https://www.gstatic.com/charts/loader.js";
        script.onload = () => {
          window.google.charts.load("current", { packages: ["gauge"] });
          window.google.charts.setOnLoadCallback(drawChart);
        };
        document.body.appendChild(script);
      }
    };

    const drawChart = () => {
      const data = window.google.visualization.arrayToDataTable([
        ["Label", "Value"],
        [`${name}`, 80],
      ]);

      const options = {
        width: 500,
        height: 180,
        redFrom: dangervalues,
        redTo: endvalues,
        yellowFrom: warningvalues,
        yellowTo: dangervalues,
        minorTicks: ticks,
        max: 6000,
      };

      const chart = new window.google.visualization.Gauge(chartRef.current);
      chart.draw(data, options);

      // Actualizaciones periódicas
      /*
      setInterval(() => {
        data.setValue(0, 1, 40 + Math.round(60 * Math.random()));
        chart.draw(data, options);
      }, 13000);

      setInterval(() => {
        data.setValue(1, 1, 40 + Math.round(60 * Math.random()));
        chart.draw(data, options);
      }, 5000);

      setInterval(() => {
        data.setValue(2, 1, 60 + Math.round(20 * Math.random()));
        chart.draw(data, options);
      }, 26000);
      */
    };

    loadGoogleCharts();
  }, []);

  return (
    <div
      ref={chartRef}
      className="w-fit flex flex-col items-center justify-center"
    ></div>
  );
}
