const API = "http://localhost:5000";

export const getConsultations = () =>
  fetch(`${API}/consultations`).then((res) => res.json());

export const addConsultation = (data) =>
  fetch(`${API}/consultations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  }).then((res) => res.json());