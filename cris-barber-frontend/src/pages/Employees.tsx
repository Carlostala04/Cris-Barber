import React, { useState } from "react";
import "../styles/employee.css";
import Table from "../components/Table";
import { mockAppointments } from "../mock/appointment.mock";
import { mockSchedules } from "../mock/schedule.mock";
export default function Employees() {
  const [isHorarios, setIsHorarios] = useState(true);

  const handleToggle = () => {
    setIsHorarios((prev) => !prev);
  };
  const formatoHora = (d: Date) =>
    new Date(d).toLocaleTimeString("es-CR", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const toggleClass = isHorarios ? "" : "back-toggle-citas";
  const activitySectionClass = isHorarios ? "schedule" : "appointment";
  return (
    <div className="employees-container">
      <h1>Bienvenido al panel de empleado</h1>
      <div className="toggle-button-container">
        <div onClick={handleToggle} className="toggle-button">
          <p>Horarios</p>
          <p>Citas</p>
          <span className={`back-toggle ${toggleClass}`}></span>
        </div>
      </div>
      <section className={`activity-section ${activitySectionClass}`}>
        {activitySectionClass === "schedule" && (
          <div className="schedule-container">
            <h2>Horarios</h2>
            {mockSchedules.length === 0 && (
              <div className="advice">
                <h2>No hay horarios disponibles</h2>
                <button>Agregar horario</button>
              </div>
            )}
            <Table
              columns={[
                {
                  header: "Hora de entrada",
                  key: "start_time",
                  render: (row) => formatoHora(row.start_time),
                },
                {
                  header: "Hora de salida",
                  key: "end_time",
                  render: (row) => formatoHora(row.end_time),
                },
              ]}
              data={mockSchedules}
              onAction={() => {
                console.log("Horarios");
              }}
              rowKey={(row) => row.id}
            />
          </div>
        )}
        {activitySectionClass === "appointment" && (
          <div className="appointment-container">
            <h2>Citas</h2>
            {mockAppointments.length === 0 && <h2>No hay citas para hoy</h2>}
            <Table
              columns={[
                { header: "Usuario", key: "id_user" },
                { header: "Servicio", key: "id_service" },
                {
                  header: "Fecha",
                  render: (row) =>
                    new Date(row.date).toLocaleDateString("es-CR",{
                      hour:"2-digit",
                      minute:"2-digit",
                      hour12:true
                    }),
                },
                
                { header: "Estado", key: "status" },
              ]}
              data={mockAppointments}
              onAction={() => console.log("Hola")}
              rowKey={(row) => row.id}
            />
          </div>
        )}
      </section>
    </div>
  );
}
