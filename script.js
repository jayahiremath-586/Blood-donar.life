const STORAGE_KEY = "bloodDonorLife_donors";

function getDonors() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function saveDonors(donors) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(donors));
}

function renderDonors(list = getDonors()) {
  const container = document.getElementById("donorList");
  document.getElementById("donorCount").textContent = getDonors().length;
  container.innerHTML = "";
  if (!list.length) {
    container.innerHTML = '<p class="empty">No donors found. Register a donor to get started.</p>';
    return;
  }
  list.forEach(donor => {
    const card = document.createElement("article");
    card.className = "donor-card";
    const blood = document.createElement("span");
    blood.className = "blood";
    blood.textContent = donor.bloodGroup;
    const name = document.createElement("h3");
    name.textContent = donor.name;
    const city = document.createElement("p");
    city.textContent = "⌖ " + donor.city;
    const phone = document.createElement("p");
    phone.textContent = "Phone: " + donor.phone;
    const call = document.createElement("a");
    call.href = "tel:" + donor.phone;
    call.textContent = "Contact donor";
    card.append(blood, name, city, phone, call);
    container.appendChild(card);
  });
}

document.getElementById("donorForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const donor = {
    name: String(data.get("name")).trim(),
    phone: String(data.get("phone")).trim(),
    bloodGroup: String(data.get("bloodGroup")),
    city: String(data.get("city")).trim()
  };
  if (!/^[0-9]{10}$/.test(donor.phone)) {
    document.getElementById("formMessage").textContent = "Please enter a valid 10-digit phone number.";
    return;
  }
  const donors = getDonors();
  if (donors.some(item => item.phone === donor.phone)) {
    document.getElementById("formMessage").textContent = "This phone number is already registered on this browser.";
    return;
  }
  donors.push(donor);
  saveDonors(donors);
  form.reset();
  document.getElementById("formMessage").textContent = "Registration successful! Your details are saved on this device.";
  renderDonors();
});

function searchDonors() {
  const group = document.getElementById("groupFilter").value;
  const city = document.getElementById("cityFilter").value.trim().toLowerCase();
  const filtered = getDonors().filter(donor =>
    (!group || donor.bloodGroup === group) &&
    (!city || donor.city.toLowerCase().includes(city))
  );
  renderDonors(filtered);
}
document.getElementById("searchBtn").addEventListener("click", searchDonors);
document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("groupFilter").value = "";
  document.getElementById("cityFilter").value = "";
  renderDonors();
});
document.getElementById("cityFilter").addEventListener("keydown", event => {
  if (event.key === "Enter") searchDonors();
});

renderDonors();