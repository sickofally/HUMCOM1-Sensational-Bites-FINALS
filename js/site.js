document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("inquiry-form");
  const message = document.getElementById("form-message");
  if (form && message) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        message.textContent = "Please check the highlighted fields and follow the hints before continuing.";
        form.reportValidity();
        return;
      }
      message.textContent = "Your sample inquiry passed the browser checks. No information was sent or saved.";
      form.reset();
    });
  }
});
