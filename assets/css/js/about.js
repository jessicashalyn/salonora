document.addEventListener("DOMContentLoaded", () => {

  // FOUNDER IMAGE
  const founderImg = document.createElement("img");
  founderImg.src = "images/ceo.png";
  document.getElementById("founder-img").appendChild(founderImg);

  // TEAM DATA
  const team = [
    { name: "Sophia", role: "Senior Stylist", img: "images/Depth 7- Frame 0 (7).jpg" },
    { name: "Olivia", role: "Color Specialist", img: "images/Depth 7- Frame 0 (8).jpg" },
    { name: "Ava", role: "Esthetician", img: "images/Depth 7- Frame 0 (9).jpg" },
    { name: "Mia", role: "Nail Technician", img: "images/Depth 7- Frame 0 (10).jpg" }
  ];

  const teamContainer = document.getElementById("team-container");

  team.forEach(member => {
    const card = document.createElement("div");
    card.classList.add("team-card");

    const img = document.createElement("img");
    img.src = member.img;

    const name = document.createElement("h4");
    name.textContent = member.name;

    const role = document.createElement("p");
    role.textContent = member.role;

    card.append(img, name, role);
    teamContainer.appendChild(card);
  });

  // SALON IMAGES
  const salonImages = [
    "images/Depth 7- Frame 0 (6).jpg",
    "images/Depth 6- Frame 1.jpg",
    "images/Depth 6- Frame 2.jpg"
  ];

  const salonContainer = document.getElementById("salon-container");

  salonImages.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    salonContainer.appendChild(img);
  });

});