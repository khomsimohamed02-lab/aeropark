/* ==========================================================
   AEROPARK - JavaScript
   Gestiona el cálculo, validación y almacenamiento local
   de una reserva de demostración.
   ========================================================== */

const PRICE_BY_TYPE = {
  exterior: 6.50,
  cubierto: 9.00,
  premium: 14.00
};

const TYPE_NAMES = {
  exterior: "Parking exterior",
  cubierto: "Parking cubierto",
  premium: "Servicio premium"
};

const euro = (value) => new Intl.NumberFormat("es-ES", {
  style: "currency", currency: "EUR"
}).format(value);

function getDuration(entryValue, exitValue) {
  const entry = new Date(entryValue);
  const exit = new Date(exitValue);
  const milliseconds = exit - entry;
  if (!entryValue || !exitValue || Number.isNaN(milliseconds) || milliseconds <= 0) return 0;
  // Se cobra cada día iniciado: 25 horas se consideran 2 días.
  return Math.max(1, Math.ceil(milliseconds / (1000 * 60 * 60 * 24)));
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium", timeStyle: "short"
  }).format(new Date(value));
}

// Código de reserva sencillo para identificar la simulación.
function createBookingCode() {
  return "AP-" + Math.floor(100000 + Math.random() * 900000);
}

// Funcionalidad de la página reservar.html.
const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {
  const typeInput = document.querySelector("#parkingType");
  const entryInput = document.querySelector("#entryDate");
  const exitInput = document.querySelector("#exitDate");

  function updateSummary() {
    const type = typeInput.value;
    const days = getDuration(entryInput.value, exitInput.value);
    const rate = PRICE_BY_TYPE[type];
    const validDays = days || 1;

    document.querySelector("#summaryType").textContent = TYPE_NAMES[type];
    document.querySelector("#summaryDays").textContent = validDays + (validDays === 1 ? " día" : " días");
    document.querySelector("#summaryRate").textContent = euro(rate);
    document.querySelector("#summaryTotal").textContent = euro(rate * validDays);
  }

  // Actualizar el precio al cambiar fechas o modalidad.
  [typeInput, entryInput, exitInput].forEach((element) => {
    element.addEventListener("change", updateSummary);
    element.addEventListener("input", updateSummary);
  });

  // Evitar que la fecha de salida sea anterior a la de entrada.
  entryInput.addEventListener("change", () => {
    exitInput.min = entryInput.value;
    if (exitInput.value && exitInput.value <= entryInput.value) {
      exitInput.value = "";
    }
    updateSummary();
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const entry = entryInput.value;
    const exit = exitInput.value;
    const now = new Date();
    const entryDate = new Date(entry);

    if (entry && entryDate < now) {
      entryInput.setCustomValidity("La entrada no puede estar en el pasado.");
    } else {
      entryInput.setCustomValidity("");
    }

    if (entry && exit && new Date(exit) <= new Date(entry)) {
      exitInput.setCustomValidity("La salida debe ser posterior a la entrada.");
    } else {
      exitInput.setCustomValidity("");
    }

    bookingForm.classList.add("was-validated");

    if (!bookingForm.checkValidity()) return;

    const type = typeInput.value;
    const days = getDuration(entry, exit);
    const rate = PRICE_BY_TYPE[type];

    const booking = {
      code: createBookingCode(),
      airport: document.querySelector("#airport").value,
      type,
      typeName: TYPE_NAMES[type],
      entry,
      exit,
      days,
      rate,
      total: days * rate,
      passenger: {
        name: document.querySelector("#fullName").value.trim(),
        dni: document.querySelector("#dni").value.trim(),
        email: document.querySelector("#email").value.trim(),
        phone: document.querySelector("#phone").value.trim()
      },
      flight: {
        airline: document.querySelector("#airline").value.trim(),
        number: document.querySelector("#flightNumber").value.trim().toUpperCase(),
        destination: document.querySelector("#flightDestination").value.trim()
      },
      vehicle: {
        plate: document.querySelector("#plate").value.trim().toUpperCase(),
        model: document.querySelector("#vehicle").value.trim(),
        color: document.querySelector("#color").value.trim()
      },
      createdAt: new Date().toISOString()
    };

    // localStorage permite recuperar la reserva en otra página del mismo navegador.
    localStorage.setItem("aeroparkBooking", JSON.stringify(booking));
    window.location.href = "confirmacion.html";
  });

  updateSummary();
}

// Mostrar los datos guardados en confirmacion.html.
const receiptContent = document.querySelector("#receiptContent");

if (receiptContent) {
  const savedBooking = localStorage.getItem("aeroparkBooking");

  if (!savedBooking) {
    document.querySelector("#emptyMessage").classList.remove("d-none");
    document.querySelector(".receipt-card").classList.add("d-none");
  } else {
    const booking = JSON.parse(savedBooking);
    document.querySelector("#bookingCode").textContent = booking.code;
    document.querySelector("#rName").textContent = booking.passenger.name;
    document.querySelector("#rEmail").textContent = booking.passenger.email;
    document.querySelector("#rAirport").textContent = booking.airport;
    document.querySelector("#rType").textContent = booking.typeName;
    document.querySelector("#rEntry").textContent = formatDate(booking.entry);
    document.querySelector("#rExit").textContent = formatDate(booking.exit);
    document.querySelector("#rDays").textContent = booking.days + (booking.days === 1 ? " día" : " días");
    document.querySelector("#rFlight").textContent = booking.flight.airline + " · " + booking.flight.number;
    document.querySelector("#rDestination").textContent = "Destino: " + booking.flight.destination;
    document.querySelector("#rVehicle").textContent = booking.vehicle.model + " · " + booking.vehicle.color;
    document.querySelector("#rPlate").textContent = "Matrícula: " + booking.vehicle.plate;
    document.querySelector("#rTotal").textContent = euro(booking.total);
  }
}
