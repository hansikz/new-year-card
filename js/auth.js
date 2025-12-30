function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "Parth Chadha" && pass === "290904") {
    window.location.href = "card.html";
  } else {
    document.getElementById("error").innerText = "Access Denied";
  }
}
