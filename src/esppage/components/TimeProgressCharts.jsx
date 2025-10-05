import React, { useEffect, useRef } from "react";

export function TimeProgressCharts() {
  const daysChartRef = useRef(null);
  const monthsChartRef = useRef(null);

  useEffect(() => {
    const loadGoogleCharts = () => {
      if (window.google && window.google.charts) {
        drawCharts();
      } else {
        const script = document.createElement("script");
        script.src = "https://www.gstatic.com/charts/loader.js";
        script.onload = () => {
          window.google.charts.load("current", { packages: ["line"] });
          window.google.charts.setOnLoadCallback(drawCharts);
        };
        document.body.appendChild(script);
      }
    };

    const drawCharts = () => {
      const { google } = window;
      const today = new Date();

      // === 📆 1. DÍAS DEL MES ACTUAL ===
      const currentDay = today.getDate();
      const totalDays = new Date(
        today.getFullYear(),
        today.getMonth() + 1,
        0
      ).getDate();

      const dayData = new google.visualization.DataTable();
      dayData.addColumn("number", "Día");
      dayData.addColumn("number", "CO2");
      dayData.addColumn("number", "CH4");

      const dayRows = [];
      for (let i = 1; i <= totalDays; i++) {
        // valores de ejemplo (simulan mediciones)
        const value1 = Math.random() * 100; // C02
        const value2 = Math.random() * 100; // CH4
        dayRows.push([i, value1, value2]);
      }
      dayData.addRows(dayRows);

      const dayOptions = {
        chart: {
          title: `Mediciones diarias (${today.toLocaleString("es-AR", {
            month: "long",
          })})`,
        },
        width: 900,
        height: 400,
        legend: { position: "bottom" },
        series: {
          0: { color: "#1f77b4", labelInLegend: "C02" },
          1: { color: "#ff7f0e", labelInLegend: "CH4" },
        },
        axes: { y: { Progress: { label: "Nivel (ppm)" } } },
      };

      const dayChart = new google.charts.Line(daysChartRef.current);
      dayChart.draw(dayData, google.charts.Line.convertOptions(dayOptions));

      // === 📅 2. MESES DEL AÑO ===
      const monthData = new google.visualization.DataTable();
      monthData.addColumn("string", "Mes");
      monthData.addColumn("number", "C02");
      monthData.addColumn("number", "CH4");

      const monthRows = [];
      for (let i = 1; i <= 12; i++) {
        const monthName = new Date(today.getFullYear(), i - 1).toLocaleString(
          "es-AR",
          { month: "short" }
        );
        // valores de ejemplo (simulan mediciones mensuales)
        const value1 = Math.random() * 100;
        const value2 = Math.random() * 100;
        monthRows.push([monthName, value1, value2]);
      }
      monthData.addRows(monthRows);

      const monthOptions = {
        chart: { title: "Mediciones mensuales del año" },
        width: 900,
        height: 400,
        legend: { position: "bottom" },
        series: {
          0: { color: "#1f77b4", labelInLegend: "C02" },
          1: { color: "#ff7f0e", labelInLegend: "CH4" },
        },
        axes: { y: { Progress: { label: "Nivel (ppm)" } } },
      };

      const monthChart = new google.charts.Line(monthsChartRef.current);
      monthChart.draw(
        monthData,
        google.charts.Line.convertOptions(monthOptions)
      );
    };

    loadGoogleCharts();
  }, []);

  return (
    <div className="flex flex-col items-center gap-10">
      {/* Gráfico de días */}
      <div
        className="shadow-lg rounded-2xl p-4 bg-white transition-transform hover:scale-[1.02]"
        style={{ width: "950px", margin: "50px", borderRadius: "5%" }}
      >
        <div ref={daysChartRef} id="days_chart"></div>
      </div>

      {/* Gráfico de meses */}
      <div
        className="shadow-lg rounded-2xl p-4 bg-white transition-transform hover:scale-[1.02]"
        style={{ width: "950px", margin: "50px", borderRadius: "5%" }}
      >
        <div ref={monthsChartRef} id="months_chart"></div>
      </div>
    </div>
  );
}
