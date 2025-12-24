import React from "react";
import patientData from "./patient_data.json";
import "./PatientTable.css";

const calculateAge = (dob) => {
  if (!dob) return "-";
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

const OptimizedPatientTable = () => {
  return (
    <div className="table-container">
      <h2>Patient Dashboard (Optimized)</h2>

      <table className="patient-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Height (cm)</th>
            <th>Weight (kg)</th>
            <th>Blood Type</th>
          </tr>
        </thead>

        <tbody>
          {patientData.map((patient, index) => (
            <tr key={index}>
              <td>{patient.name}</td>
              <td>{calculateAge(patient.date_of_birth)}</td>
              <td>{patient.gender}</td>
              <td>{patient.height_cm ?? "-"}</td>
              <td>{patient.weight_kg ?? "-"}</td>
              <td>{patient.blood_type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OptimizedPatientTable;
