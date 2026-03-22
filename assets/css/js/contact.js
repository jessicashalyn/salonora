// Navigation redirect
function go(page) {
  window.location.href = page;
}

// Form submit
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
});