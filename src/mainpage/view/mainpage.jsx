import { EspCard } from "../components/espcard.jsx";

export function MainPage() {
  const devices = [
    {
      name: "Aula 1",
      state: "online",
      ip: "192.168.0.45",
      lastUpdate: "hace 2 min",
      mq2: 350,
      mq135: 890,
    },
    {
      name: "Aula 2",
      state: "offline",
      ip: "192.168.0.46",
      lastUpdate: "hace 10 min",
      mq2: 0,
      mq135: 0,
    },
    {
      name: "Laboratorio",
      state: "online",
      ip: "192.168.0.47",
      lastUpdate: "hace 5 min",
      mq2: 150,
      mq135: 450,
    },
  ];

  return (
    <>
      <header
        className="d-flex justify-content-end align-items-center mb-4"
        style={{
          padding: "10px 20px",
          borderBottom: "1px solid #ddd",
        }}
      >
        <h3
          className="text-end fw-semibold"
          style={{
            color: "#333",
            letterSpacing: "0.5px",
            marginBottom: "0",
          }}
        >
          Dispositivos encontrados: {devices.length}
        </h3>
      </header>

      <div className="row">
        {devices.map((d, idx) => (
          <EspCard key={idx} {...d} />
        ))}
      </div>
    </>
  );
}
