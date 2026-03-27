const patientNameInput = document.getElementById("patientName");
const patientPhoneInput = document.getElementById("patientPhone");
const bloodPressureInput = document.getElementById("blood-pressure");
const btnRegister = document.getElementById("btnRegister");
const listPatient = document.getElementById("listPatient");

const patients = [
  {
    name: "Le Van A",
    phone: "0878767651",
    bloodPressure: 140,
  },
  {
    name: "Le Van B",
    phone: "0878717651",
    bloodPressure: 80,
  },
];

function getBloodPressureStatus(value) {
  if (value >= 140) return "huyết áp cao (Hypertension)";
  if (value >= 90 && value <= 139) return "huyết áp ổn định (Normal)";
  return "huyết áp thấp (Hypotension)";
}

function renderPatients(data) {
  listPatient.innerHTML = data
    .map((patient, index) => {
      const status = getBloodPressureStatus(patient.bloodPressure);
      const rowClass = index % 2 === 1 ? "even-row" : "";
      const statusClass = patient.bloodPressure >= 140 ? "priority-high" : "";
      return`
      <tr class="${rowClass}">
      <td>${index + 1}</td>
      <td>${patient.name}</td>
      <td>${patient.phone}</td>
      <td>${patient.bloodPressure}</td>
      <td class="${statusClass}">${status}</td>
    </tr>`
    });
}

function clearForm() {
  patientNameInput.value = "";
  patientPhoneInput.value = "";
  bloodPressureInput.value = "";
}

function handleAddPatient() {
  const name = patientNameInput.value.trim();
  const phone = patientPhoneInput.value.trim();
  const bloodPressureValue = Number(bloodPressureInput.value);

  if (!name) {
    alert("tên bệnh nhân không được để trống");
    return;
  }

  if (!phone) {
    alert("số điện thoại không được để trống");
    return;
  }

  if (!bloodPressureInput.value || Number.isNaN(bloodPressureValue) || bloodPressureValue <= 0) {
    alert("huyết áp phải lớn hơn 0");
    return;
  }

  const newPatient = {
    name,
    phone,
    bloodPressure: bloodPressureValue,
  };

  patients.push(newPatient);
  clearForm();
  renderPatients(patients);
}

btnRegister.addEventListener("click", handleAddPatient);

renderPatients(patients);
