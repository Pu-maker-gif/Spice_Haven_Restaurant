document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("bookingForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // Inputs
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();

    // Regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Clear errors
    document.querySelectorAll("small").forEach(el => el.innerText = "");

    // Name
    if (name === "" || name.length < 3 || name.length > 30) {
      document.getElementById("nameError").innerText =
        "Name must be between 3 and 30 characters";
      isValid = false;
    }

    // Email
    if (!emailPattern.test(email)) {
      document.getElementById("emailError").innerText =
        "Enter a valid email address";
      isValid = false;
    }

    // Phone
    if (phone.length < 10 || phone.length > 15) {
      document.getElementById("phoneError").innerText =
        "Phone number must be 10–15 digits";
      isValid = false;
    }

    // Date
    if (date === "") {
      document.getElementById("dateError").innerText =
        "Please select a date";
      isValid = false;
    }

    // Message
    if (message.length < 5 || message.length > 200) {
      document.getElementById("messageError").innerText =
        "Message must be 5–200 characters";
      isValid = false;
    }

    // Success
    if (isValid) {
      alert("Booking request submitted successfully!");
      form.reset();
    }
  });

  // Handle hash for tabs
  const hash = window.location.hash;
  if (hash === '#Drinks' || hash === '#desserts') {
    const tabLink = document.querySelector(`a[href="${hash}"]`);
    if (tabLink) {
      tabLink.click();
    }
  }

});
(function () {
  const badge = document.getElementById("todaySpecial");
  if (!badge) return;

  const today = new Date().getDay(); 
  // 0=Sun, 5=Fri, 6=Sat

  const showDays = [5, 6, 0]; // Fri, Sat, Sun

  if (showDays.includes(today)) {
    badge.style.display = "inline-block";
  }
})();
