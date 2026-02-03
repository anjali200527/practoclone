import { useParams, useNavigate } from "react-router-dom";
import doctors from "../data/doctors";
import { useState } from "react";

function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [date, setDate] = useState("");

  const doctor = doctors.find((d) => d.id === Number(id));
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleBook = () => {
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.push({
      id: Date.now(),
      patientName: currentUser.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      date,
      status: "Pending",
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));
    alert("Appointment Requested!");
    navigate("/my-appointments");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Book with {doctor.name}</h2>
      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <button onClick={handleBook}>Confirm</button>
    </div>
  );
}

export default BookAppointment;
