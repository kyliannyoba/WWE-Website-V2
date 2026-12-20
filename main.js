const button = document.getElementById("toggle-dark-mode");

button.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        button.innerHTML = "🌙";
    } else {
        button.innerHTML = "☀️";
    }

});