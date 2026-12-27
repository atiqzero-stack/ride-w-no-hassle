/* =========================================================
   Ride With No Hassle: site scripts
   ========================================================= */

// ---------- 1. YOUR SETTINGS (edit these) ----------
const BUSINESS_EMAIL = "bookings@example.com"; // TODO: where booking requests go

// Your cars. Add, remove or edit entries; the site updates automatically.
// type: economy | suv | van | premium   body: sedan | hatch | suv | van
const FLEET = [
  { id: "corolla",  name: "Toyota Corolla",    sub: "or similar", type: "economy", body: "sedan", price: 39,  seats: 5, bags: 2, trans: "Automatic", fuel: "Hybrid" },
  { id: "civic",    name: "Honda Civic",       sub: "or similar", type: "economy", body: "hatch", price: 42,  seats: 5, bags: 2, trans: "Automatic", fuel: "Petrol" },
  { id: "rav4",     name: "Toyota RAV4",       sub: "or similar", type: "suv",     body: "suv",   price: 59,  seats: 5, bags: 4, trans: "Automatic", fuel: "Hybrid" },
  { id: "explorer", name: "Ford Explorer",     sub: "or similar", type: "suv",     body: "suv",   price: 74,  seats: 7, bags: 4, trans: "Automatic", fuel: "Petrol" },
  { id: "sienna",   name: "Toyota Sienna",     sub: "or similar", type: "van",     body: "van",   price: 89,  seats: 8, bags: 5, trans: "Automatic", fuel: "Hybrid" },
  { id: "model3",   name: "Tesla Model 3",     sub: "or similar", type: "premium", body: "sedan", price: 95,  seats: 5, bags: 2, trans: "Automatic", fuel: "Electric" },
  { id: "bmw5",     name: "BMW 5 Series",      sub: "or similar", type: "premium", body: "sedan", price: 119, seats: 5, bags: 3, trans: "Automatic", fuel: "Petrol" },
];

// Simple car silhouettes, one per body style. Swap for real photos later
// by replacing carVisual() with an <img src="images/...">.
const SILHOUETTES = {
  sedan: `<svg viewBox="0 0 200 80" aria-hidden="true"><path fill="COLOR" d="M10 55 Q10 45 22 43 L55 38 Q75 18 100 17 L130 17 Q150 18 165 38 L182 42 Q192 45 192 55 L192 60 L10 60 Z"/><path fill="#fff" opacity=".85" d="M62 38 Q78 23 98 22 L108 22 L108 38 Z M114 22 L128 22 Q144 23 156 38 L114 38 Z"/><circle cx="50" cy="60" r="13" fill="#14213d"/><circle cx="50" cy="60" r="5" fill="#cfd8ec"/><circle cx="152" cy="60" r="13" fill="#14213d"/><circle cx="152" cy="60" r="5" fill="#cfd8ec"/></svg>`,
  hatch: `<svg viewBox="0 0 200 80" aria-hidden="true"><path fill="COLOR" d="M14 55 Q14 45 26 43 L60 37 Q80 16 108 15 L150 15 Q165 16 175 35 L184 45 Q188 50 188 56 L188 60 L14 60 Z"/><path fill="#fff" opacity=".85" d="M66 37 Q83 21 104 20 L114 20 L114 37 Z M120 20 L148 20 Q160 21 168 37 L120 37 Z"/><circle cx="52" cy="60" r="13" fill="#14213d"/><circle cx="52" cy="60" r="5" fill="#cfd8ec"/><circle cx="150" cy="60" r="13" fill="#14213d"/><circle cx="150" cy="60" r="5" fill="#cfd8ec"/></svg>`,
  suv: `<svg viewBox="0 0 200 80" aria-hidden="true"><path fill="COLOR" d="M10 56 Q10 40 22 38 L48 34 Q62 10 86 9 L160 9 Q174 10 180 30 L188 38 Q192 44 192 56 L192 60 L10 60 Z"/><path fill="#fff" opacity=".85" d="M56 34 Q67 15 86 14 L110 14 L110 34 Z M116 14 L158 14 Q170 15 174 34 L116 34 Z"/><circle cx="50" cy="60" r="14" fill="#14213d"/><circle cx="50" cy="60" r="6" fill="#cfd8ec"/><circle cx="154" cy="60" r="14" fill="#14213d"/><circle cx="154" cy="60" r="6" fill="#cfd8ec"/></svg>`,
  van: `<svg viewBox="0 0 200 80" aria-hidden="true"><path fill="COLOR" d="M10 56 Q10 40 20 36 L38 30 Q50 8 70 7 L178 7 Q190 8 190 22 L190 60 L10 60 Z"/><path fill="#fff" opacity=".85" d="M44 30 Q54 13 70 12 L92 12 L92 30 Z M98 12 L136 12 L136 30 L98 30 Z M142 12 L182 12 L182 30 L142 30 Z"/><circle cx="48" cy="60" r="13" fill="#14213d"/><circle cx="48" cy="60" r="5" fill="#cfd8ec"/><circle cx="158" cy="60" r="13" fill="#14213d"/><circle cx="158" cy="60" r="5" fill="#cfd8ec"/></svg>`,
};
const TYPE_COLORS = { economy: "#4f8cff", suv: "#2bb673", van: "#8b5cf6", premium: "#ff6b2c" };
const TYPE_LABELS = { economy: "Economy", suv: "SUV", van: "Van", premium: "Premium" };

// ---------- 2. HELPERS ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
// Local date as YYYY-MM-DD (toISOString would use UTC and can be off by a day)
const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

function rentalDays(pickup, ret) {
  if (!pickup || !ret) return 0;
  const ms = new Date(ret) - new Date(pickup);
  return ms > 0 ? Math.round(ms / 86400000) : 0;
}

function carVisual(car) {
  return SILHOUETTES[car.body].replace("COLOR", TYPE_COLORS[car.type]);
}

// ---------- 3. FLEET ----------
function renderFleet(filter = "all") {
  const grid = $("#fleetGrid");
  const cars = filter === "all" ? FLEET : FLEET.filter((c) => c.type === filter);
  grid.innerHTML = cars.map((car) => `
    <article class="car-card card">
      <div class="car-visual">
        <span class="car-tag">${TYPE_LABELS[car.type]}</span>
        ${carVisual(car)}
      </div>
      <div class="car-body">
        <h3>${car.name}</h3>
        <p class="car-sub">${car.sub}</p>
        <ul class="car-specs">
          <li>👤 ${car.seats} seats</li>
          <li>🧳 ${car.bags} bags</li>
          <li>⚙️ ${car.trans}</li>
          <li>⛽ ${car.fuel}</li>
        </ul>
        <div class="car-foot">
          <span class="price">${money(car.price)}<small>/day</small></span>
          <button class="btn btn-sm btn-primary" data-book="${car.id}">Book</button>
        </div>
      </div>
    </article>`).join("");
}

$$(".chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderFleet(chip.dataset.filter);
  })
);

// "Book" on a car card: preselect it in the booking form
$("#fleetGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-book]");
  if (!btn) return;
  $("#carSelect").value = btn.dataset.book;
  updateSummary();
  $("#book").scrollIntoView();
});

// ---------- 4. DATE INPUTS ----------
function wireDates(form) {
  const pickup = form.elements.pickup;
  const ret = form.elements.return;
  pickup.min = todayISO();
  ret.min = todayISO();
  pickup.addEventListener("change", () => {
    ret.min = pickup.value || todayISO();
    if (ret.value && ret.value <= pickup.value) ret.value = "";
  });
}

function validateDates(form) {
  const { pickup, return: ret } = form.elements;
  if (pickup.value < todayISO()) return "Pickup date can't be in the past.";
  if (rentalDays(pickup.value, ret.value) < 1) return "Return date must be after the pickup date.";
  return "";
}

// Marks empty required fields; returns true if all are filled
function checkRequired(form) {
  let ok = true;
  $$("[required]", form).forEach((el) => {
    const empty = !el.value.trim() || (el.type === "email" && !el.checkValidity());
    el.classList.toggle("invalid", empty);
    if (empty) ok = false;
  });
  return ok;
}

// ---------- 5. QUICK BOOK (hero) ----------
const quickBook = $("#quickBook");
const bookingForm = $("#bookingForm");
wireDates(quickBook);
wireDates(bookingForm);

quickBook.addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $(".form-error", quickBook);
  if (!checkRequired(quickBook)) return (err.textContent = "Please fill in all fields.");
  const dateErr = validateDates(quickBook);
  if (dateErr) return (err.textContent = dateErr);
  err.textContent = "";

  // Carry the choices over to the full booking form
  ["location", "pickup", "return"].forEach((name) => {
    bookingForm.elements[name].value = quickBook.elements[name].value;
  });
  bookingForm.elements.return.min = quickBook.elements.pickup.value;
  updateSummary();
  $("#fleet").scrollIntoView();
});

// ---------- 6. BOOKING FORM + PRICE SUMMARY ----------
const carSelect = $("#carSelect");
FLEET.forEach((car) => {
  carSelect.insertAdjacentHTML("beforeend",
    `<option value="${car.id}">${car.name} (${money(car.price)}/day)</option>`);
});

function calcQuote() {
  const f = bookingForm.elements;
  const car = FLEET.find((c) => c.id === f.car.value);
  const days = rentalDays(f.pickup.value, f.return.value);
  const extras = $$('input[name="extra"]:checked', bookingForm);
  const extrasPerDay = extras.reduce((sum, el) => sum + Number(el.dataset.price), 0);
  return {
    car, days, extras, extrasPerDay,
    total: car && days ? (car.price + extrasPerDay) * days : 0,
  };
}

function updateSummary() {
  const q = calcQuote();
  const box = $("#summary");
  if (!q.car) { box.hidden = true; return; }
  box.hidden = false;
  $("#sumCar").textContent = q.car.name;
  $("#sumRate").textContent = money(q.car.price);
  $("#sumDays").textContent = q.days || "-";
  $("#sumExtras").textContent = q.extrasPerDay ? `${money(q.extrasPerDay)}/day` : "None";
  $("#sumTotal").textContent = q.total ? money(q.total) : "-";
}

bookingForm.addEventListener("input", updateSummary);
bookingForm.addEventListener("change", updateSummary);

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $(".form-error", bookingForm);
  if (!checkRequired(bookingForm)) return (err.textContent = "Please fill in all required fields.");
  const dateErr = validateDates(bookingForm);
  if (dateErr) return (err.textContent = dateErr);
  err.textContent = "";

  const f = bookingForm.elements;
  const q = calcQuote();
  const extrasText = q.extras.map((el) => el.parentElement.textContent.trim()).join(", ") || "None";

  // No server yet: open the customer's email app with the booking pre-filled.
  // See README.md for how to receive bookings without email (e.g. Formspree).
  const body = [
    `Name: ${f.name.value}`,
    `Phone: ${f.phone.value}`,
    `Email: ${f.email.value}`,
    `Car: ${q.car.name}`,
    `Location: ${f.location.value}`,
    `Pickup: ${f.pickup.value}`,
    `Return: ${f.return.value} (${q.days} days)`,
    `Extras: ${extrasText}`,
    `Estimated total: ${money(q.total)}`,
    `Notes: ${f.notes.value || "-"}`,
  ].join("\n");
  const subject = `Booking request: ${q.car.name}, ${f.pickup.value}`;
  window.location.href =
    `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const ok = $("#bookingSuccess");
  ok.hidden = false;
  ok.textContent = `Thanks, ${f.name.value.split(" ")[0]}! Your email app should open with your booking request. Send it and we'll confirm shortly.`;
});

// Clear the red outline once a field is fixed
document.addEventListener("input", (e) => {
  if (e.target.classList.contains("invalid") && e.target.value.trim()) e.target.classList.remove("invalid");
});

// ---------- 7. MOBILE NAV ----------
const toggle = $(".nav-toggle");
const nav = $(".site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("a", nav).forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

// ---------- 8. INIT ----------
renderFleet();
$("#year").textContent = new Date().getFullYear();
