import { Link } from "react-router-dom";

export function EspCard({ name, state, ip, lastUpdate, mq2, mq135 }) {
  // Función para colorear valores según nivel
  const getLevelColor = (value, type) => {
    if (type === "mq2") {
      if (value < 300) return "text-success"; // seguro
      if (value < 600) return "text-warning"; // moderado
      return "text-danger"; // crítico
    }
    if (type === "mq135") {
      if (value < 500) return "text-success";
      if (value < 1000) return "text-warning";
      return "text-danger";
    }
    return "text-secondary";
  };

  return (
    <div className="col-sm-6 mb-3">
      <div className="card shadow-sm">
        {/* Cabecera */}
        <div className="card-header d-flex justify-content-between align-items-center">
          <span className="fw-bold">{name}</span>
          <div className="d-flex align-items-center gap-2">
            <span
              className={`rounded-circle d-inline-block`}
              style={{
                width: "10px",
                height: "10px",
                backgroundColor: state === "online" ? "#22c55e" : "#9ca3af",
              }}
            ></span>
            <span className="text-capitalize small">{state}</span>
          </div>
        </div>

        {/* Cuerpo */}
        <div className="card-body">
          {/* Info técnica */}
          {ip && <p className="card-text mb-1 text-muted">IP: {ip}</p>}
          {lastUpdate && (
            <p className="card-text mb-3 text-muted">
              Última actualización: {lastUpdate}
            </p>
          )}

          {/* Sensores */}
          <p className={`card-text ${getLevelColor(mq2, "mq2")} mb-1`}>
            MQ2 (Humo/Gases): {mq2} ppm
          </p>
          <p className={`card-text ${getLevelColor(mq135, "mq135")} mb-3`}>
            MQ135 (Calidad aire): {mq135} ppm
          </p>

          {/* Botón */}
          <Link to={`/devices/${ip}`} className="btn btn-primary">
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
}
