document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const data = new FormData(this);
  const subject = encodeURIComponent("Zapytanie o korepetycje — " + data.get("subject"));
  const body = encodeURIComponent(
    "Imię: " + data.get("name") + "\n" +
    "E-mail: " + data.get("email") + "\n" +
    "Przedmiot: " + data.get("subject") + "\n\n" +
    "Wiadomość:\n" + data.get("message")
  );
  window.location.href = "mailto:kontakt.sx.matematyka.fizyka@gmail.com?subject=" + subject + "&body=" + body;
});
