// HERO IMAGE
document.addEventListener("DOMContentLoaded", () => {
  const heroImage = document.createElement("img");
  heroImage.src = "images/Depth 6- Frame 0.jpg";
  document.getElementById("hero-img").appendChild(heroImage);
});

// SERVICES DATA
const services = [
  {
    title: "Haircut",
    desc: "Precision cuts and styling for all hair types.",
    img: "images/Depth 7- Frame 0.jpg"
  },
  {
    title: "Facial",
    desc: "Rejuvenating facials tailored to your skin.",
    img: "images/Depth 7- Frame 0 (1).jpg"
  },
  {
    title: "Makeup",
    desc: "Professional makeup for any occasion.",
    img: "images/Depth 7- Frame 0 (2).jpg"
  },
  {
    title: "Spa",
    desc: "Relaxing spa treatments for wellness.",
    img: "images/Depth 7- Frame 0 (3).jpg"
  }
];

// RENDER SERVICES
const container = document.getElementById("services-container");

services.forEach(service => {
  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = service.img;

  const title = document.createElement("h3");
  title.textContent = service.title;

  const desc = document.createElement("p");
  desc.textContent = service.desc;

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(desc);

  container.appendChild(card);
});

// NAVBAR ACTIVE
const navItems = document.querySelectorAll(".nav-links li");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    item.classList.add("active");
  });
});

// BUTTON CLICK
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Booking feature coming soon!");
  });
});

document.querySelectorAll(".footer-links a").forEach(link => {
  link.addEventListener("click", () => {
    alert("Navigation coming soon!");
  });
});