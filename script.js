alert("Welcome to SheruBhai Fitness Studio!");
let year = new Date().getFullYear();
document.querySelector("footer p").innerHTML =
    "SheruBhai Fitness Studio. All rights reserved. " + year;
let services = document.querySelectorAll(".services-content div");
for (let i = 0; i < services.length; i++) {
    services[i].onclick = function() {
        alert("You selected " + services[i].innerText);
    };

}
let plans = document.querySelectorAll(".membership-content div");
for (let i = 0; i < plans.length; i++) {

    plans[i].onclick = function() {
        alert("You selected " + plans[i].innerText);
    };

}
let button = document.querySelector(".main-btn");
button.onclick = function() {
    alert("Explore our fitness services!");
};
