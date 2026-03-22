document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("serviceModal");
  const closeBtn = document.querySelector(".close");
  const serviceDetails = document.getElementById("serviceDetails");

  const serviceData = {
    haircut: {
      title: "Precision Haircut",
      description: "Experience a haircut tailored to your unique style and preferences. Includes consultation, cut, and styling.",
      benefits: ["Personalized Consultation", "Expert Styling", "Premium Products"],
      duration: "60 minutes",
      price: "$75"
    },
    facial: {
      title: "Facial Treatments",
      description: "Rejuvenate your skin with customized facial treatments.",
      benefits: ["Deep Cleansing", "Hydration", "Glow Boost"],
      duration: "2 hours",
      price: "$120"
    }
    // Add more services here
  };

  document.querySelectorAll(".view-details").forEach(btn => {
    btn.addEventListener("click", e => {
      const serviceKey = e.target.closest(".service-card").dataset.service;
      const data = serviceData[serviceKey];

      serviceDetails.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.description}</p>
        <h3>Benefits</h3>
        <ul>${data.benefits.map(b => `<li>${b}</li>`).join("")}</ul>
        <p><strong>Duration:</strong> ${data.duration}</p>
        <p><strong>Price:</strong> ${data.price}</p>
        <button id="bookBtn">Book Appointment</button>
      `;

      modal.style.display = "block";

      document.getElementById("bookBtn").addEventListener("click", () => {
        alert("Booking flow continues here (date, time, payment)...");
      });
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("serviceModal");
  const closeBtn = document.querySelector(".close");
  const serviceDetails = document.getElementById("serviceDetails");

  // Service data
  const serviceData = {
    haircut: {
      title: "Precision Haircut",
      description: "Experience a haircut tailored to your unique style.",
      benefits: ["Consultation", "Expert Styling", "Premium Products"],
      duration: "60 minutes",
      price: "$75"
    },
    facial: {
      title: "Facial Treatments",
      description: "Rejuvenate your skin with customized facial treatments.",
      benefits: ["Deep Cleansing", "Hydration", "Glow Boost"],
      duration: "2 hours",
      price: "$120"
    }
  };

  // Step templates
  const steps = {
    details: data => `
      <h2>${data.title}</h2>
      <p>${data.description}</p>
      <h3>Benefits</h3>
      <ul>${data.benefits.map(b => `<li>${b}</li>`).join("")}</ul>
      <p><strong>Duration:</strong> ${data.duration}</p>
      <p><strong>Price:</strong> ${data.price}</p>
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
    <img src="images/Depth 6- Frame 0 (1).jpg" alt="Success" class="success-img">
    <h2>Your appointment is booked!</h2>
    <p>Booking ID: #1234567890</p>
    <p>Service: Haircut</p>
    <p>Date: July 20, 2024</p>
    <p>Time: 2:00 PM</p>
    <button onclick="location.reload()">Go to Home</button>
  </div>
`
  };

  // Event binding
  document.querySelectorAll(".view-details").forEach(btn => {
    btn.addEventListener("click", e => {
      const serviceKey = e.target.closest(".service-card").dataset.service;
      const data = serviceData[serviceKey];
      serviceDetails.innerHTML = steps.details(data);
      modal.style.display = "block";

      document.getElementById("bookBtn").addEventListener("click", () => {
        serviceDetails.innerHTML = steps.date;
        document.getElementById("nextDate").addEventListener("click", () => {
          serviceDetails.innerHTML = steps.time;
          document.querySelectorAll(".slot").forEach(slot => {
            slot.addEventListener("click", () => {
              serviceDetails.innerHTML = steps.form;
              document.getElementById("confirmDetails").addEventListener("click", () => {
                serviceDetails.innerHTML = steps.payment;
                document.getElementById("payNow").addEventListener("click", () => {
                  serviceDetails.innerHTML = steps.success;
                });
              });
            });
          });
        });
      });
    });
  });

  closeBtn.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });
});
