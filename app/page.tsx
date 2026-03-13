"use client";

import { useEffect, useState } from "react";

type Contact = {
  address: string;
  number: string;
  email: string;
};

type Patient = {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  medical_issue: string;
  contact: Contact[];
};

export default function Home() {

  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    fetch("/api/patients")
      .then((res) => res.json())
      .then((data) => setPatients(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Patient Dashboard
      </h1>

      {patients.map((patient) => (
        <div
          key={patient.patient_id}
          className="border p-4 mb-3 rounded"
        >
          <h2>{patient.patient_name}</h2>
          <p>Age: {patient.age}</p>
          <p>Issue: {patient.medical_issue}</p>
          <p>Email: {patient.contact[0].email}</p>
        </div>
      ))}
    </div>
  );
}