import { useParams } from "react-router-dom";
import { GaugeChart } from "../components/Gauge";
import { TimeProgressCharts } from "../components/TimeProgressCharts";

export function EspDetails() {
  const ip = useParams();
  // Realizar llamadas al backend mediante id;
  return (
    <>
      {/* Graficos tiempo real */}
      <h1 style={{ justifyContent: "center" }}> Nombre</h1>
      <h2 style={{ justifyContent: "center" }}> Ip: </h2>
      <div style={{ display: "inline" }}>
        <GaugeChart
          name="CO2"
          warningvalues={1000}
          dangervalues={2000}
          endvalues={6000}
          ticks={50}
        />
        <GaugeChart
          name="CH4"
          warningvalues={1500}
          dangervalues={5000}
          endvalues={6000}
          ticks={50}
        />
      </div>

      {/* Grafico mensual */}
      {/* Grafico anual */}
      <TimeProgressCharts></TimeProgressCharts>
    </>
  );
}
