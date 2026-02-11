const form = document.getElementById("payrollForm");
const empName = document.getElementById("empName");
const hours = document.getElementById("hours");
const rate = document.getElementById("rate");
const tax = document.getElementById("tax");
const otherDed = document.getElementById("otherDed");

const tbody = document.getElementById("payrollTbody");
const sumEmployees = document.getElementById("sumEmployees");
const sumGross = document.getElementById("sumGross");
const sumDed = document.getElementById("sumDed");
const sumNet = document.getElementById("sumNet");

const resetBtn = document.getElementById("resetBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const submitBtn = document.getElementById("submitBtn");

let payrollData = [];
let editIndex = null;

const peso = amount => `₱${amount.toFixed(2)}`;

function updateSummary() {
  let totalGross = 0;
  let totalDed = 0;
  let totalNet = 0;

  payrollData.forEach(p => {
    totalGross += p.gross;
    totalDed += p.totalDed;
    totalNet += p.net;
  });

  sumEmployees.textContent = payrollData.length;
  sumGross.textContent = peso(totalGross);
  sumDed.textContent = peso(totalDed);
  sumNet.textContent = peso(totalNet);
}

function renderTable() {
  tbody.innerHTML = "";

  payrollData.forEach((p, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.name}</td>
      <td>${p.hours}</td>
      <td>${peso(p.rate)}</td>
      <td>${peso(p.gross)}</td>
      <td>${peso(p.taxAmount)}</td>
      <td>${peso(p.other)}</td>
      <td><strong>${peso(p.net)}</strong></td>
      <td>
        <button class="secondary editBtn" data-index="${index}">Edit</button>
        <button class="secondary deleteBtn" data-index="${index}">Delete</button>
      </td>
    `;

    tbody.appendChild(tr);
  });

  updateSummary();
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = empName.value.trim();
  const hrs = parseFloat(hours.value);
  const rt = parseFloat(rate.value);
  const taxRate = parseFloat(tax.value);
  const other = parseFloat(otherDed.value);

  if (!name || hrs < 0 || rt < 0 || taxRate < 0 || other < 0) {
    alert("Please enter valid values.");
    return;
  }

  const gross = hrs * rt;
  const taxAmount = gross * (taxRate / 100);
  const totalDed = taxAmount + other;
  const net = gross - totalDed;

  const record = { name, hours: hrs, rate: rt, gross, taxAmount, other, totalDed, net };

  if (editIndex === null) {
    payrollData.push(record);
  } else {
    payrollData[editIndex] = record;
    editIndex = null;
    submitBtn.textContent = "Add to Payroll";
  }

  renderTable();
  form.reset();
  tax.value = 10;
  otherDed.value = 0;
});
tbody.addEventListener("click", e => {
  const index = e.target.dataset.index;

  if (e.target.classList.contains("deleteBtn")) {
    payrollData.splice(index, 1);
    renderTable();
  }

  if (e.target.classList.contains("editBtn")) {
    const r = payrollData[index];

    empName.value = r.name;
    hours.value = r.hours;
    rate.value = r.rate;
    tax.value = ((r.taxAmount / r.gross) * 100).toFixed(2);
    otherDed.value = r.other;

    editIndex = index;
    submitBtn.textContent = "Update Payroll";
  }
});

resetBtn.addEventListener("click", () => {
  form.reset();
  tax.value = 10;
  otherDed.value = 0;
  editIndex = null;
  submitBtn.textContent = "Add to Payroll";
});

clearAllBtn.addEventListener("click", () => {
  if (payrollData.length === 0) return;

  if (confirm("Are you sure you want to clear all payroll records?")) {
    payrollData = [];
    renderTable();
  }
});