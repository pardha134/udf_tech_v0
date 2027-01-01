document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }




  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent("Website enquiry from " + data.get("name"));
      const body = encodeURIComponent(
        "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
        "\nCompany: " + (data.get("company") || "Not provided") +
        "\n\nMessage:\n" + data.get("message")
      );
      document.querySelector(".form-status").textContent = "Opening your email application…";
      window.location.href = "mailto:info@udftechservices.com?subject=" + subject + "&body=" + body;
    });
  } 

  const aboutSection = document.querySelector(".about-section");

    if (aboutSection) {
        console.log("UDF About Us section loaded successfully!");
    } 
    
}); 

