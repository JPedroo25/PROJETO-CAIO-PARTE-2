const joinButton = document.getElementById("joinButton");
const welcomeSection = document.getElementById("welcome");
const dashboardSection = document.getElementById("dashboard");

joinButton.addEventListener("click", function () {
  welcomeSection.style.display = "none";
  dashboardSection.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
});