document.addEventListener("DOMContentLoaded", () => {

  const modal = document.getElementById("modal");
  const serviceDetails = document.getElementById("serviceDetails");
  const closeBtn = document.getElementById("closeBtn");

  const steps = {
    details: (title) => `
      <h2>${title}</h2>
      <p>Professional ${title} service.</p>

      <h3>Benefits</h3>
      <ul>
        <li>Expert service</li>
        <li>High quality products</li>
        <li>Best experience</li>
      </ul>

      <p><strong>Duration:</strong> 60 mins</p>
      <p><strong>Price:</strong> $50</p>

      <button id="bookBtn">Book Appointment</button>
    `,

    date: `
      <h2>Select Date</h2>
      <input type="date" id="datePicker">
      <button id="nextDate">Next</button>
    `,

    time: `
      <h2>Select Time</h2>
      <div class="time-slots">
        <button class="slot">9:00 AM</button>
        <button class="slot">9:30 AM</button>
        <button class="slot">11:00 AM</button>
        <button class="slot">11:30 AM</button>
      </div>
    `,

    form: `
      <h2>Enter Your Details</h2>
      <input type="text" id="name" placeholder="Full Name">
      <input type="text" id="phone" placeholder="Phone Number">
      <textarea id="notes" placeholder="Notes (optional)"></textarea>
      <button id="confirmDetails">Confirm Booking</button>
    `,

    payment: `
      <h2>Confirm Payment</h2>
      <input type="text" placeholder="Card Number">
      <input type="text" placeholder="Name on Card">
      <input type="text" placeholder="Expiry MM/YY">
      <input type="text" placeholder="CVV">
      <p>Total: $50.00</p>
      <button id="payNow">Pay Now</button>
    `,

    success: `
      <div class="success-box">
        <img src="images/Depth 6- Frame 0 (1).jpg" class="success-img">
        <h2>Your appointment is booked!</h2>
        <p>Booking ID: #1234567890</p>
        <p id="finalService"></p>
        <p id="finalDate"></p>
        <p id="finalTime"></p>
        <button onclick="location.reload()">Go to Home</button>
      </div>
    `
  };

  let selectedService = "";
  let selectedDate = "";
  let selectedTime = "";

  /* CLICK VIEW DETAILS */
  document.querySelectorAll(".view-details").forEach(btn => {
    btn.addEventListener("click", e => {

      const card = e.target.closest(".service-card");
      selectedService = card.querySelector("h3").innerText;

      modal.style.display = "block";
      serviceDetails.innerHTML = steps.details(selectedService);

      bindDetailsStep();
    });
  });

  /* STEP FUNCTIONS */

  function bindDetailsStep() {
    document.getElementById("bookBtn").onclick = () => {
      serviceDetails.innerHTML = steps.date;
      bindDateStep();
    };
  }

  function bindDateStep() {
    document.getElementById("nextDate").onclick = () => {
      selectedDate = document.getElementById("datePicker").value;
      serviceDetails.innerHTML = steps.time;
      bindTimeStep();
    };
  }

  function bindTimeStep() {
    document.querySelectorAll(".slot").forEach(slot => {
      slot.onclick = () => {
        selectedTime = slot.innerText;
        serviceDetails.innerHTML = steps.form;
        bindFormStep();
      };
    });
  }

  function bindFormStep() {
    document.getElementById("confirmDetails").onclick = () => {
      serviceDetails.innerHTML = steps.payment;
      bindPaymentStep();
    };
  }

  function bindPaymentStep() {
    document.getElementById("payNow").onclick = () => {
      serviceDetails.innerHTML = steps.success;

      // INSERT FINAL VALUES
      document.getElementById("finalService").innerText = "Service: " + selectedService;
      document.getElementById("finalDate").innerText = "Date: " + selectedDate;
      document.getElementById("finalTime").innerText = "Time: " + selectedTime;
    };
  }

  /* CLOSE MODAL */
  closeBtn.onclick = () => modal.style.display = "none";

  window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
  };

});