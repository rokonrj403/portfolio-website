// show greeting message based on time
window.onload = function() {
    var greetEl = document.getElementById("greeting");

    if (greetEl) {
        var hour = new Date().getHours();
        var msg = "Web Developer";

        if (hour < 12) {
            msg = "Good Morning, Web Developer";
        } else if (hour < 18) {
            msg = "Good Afternoon, Web Developer";
        } else {
            msg = "Good Evening, Web Developer";
        }

        greetEl.innerText = msg;
    }
};

// highlight the clicked nav link
function setActive(el) {
    var links = document.querySelectorAll(".nav-link");
    for (var i = 0; i < links.length; i++) {
        links[i].classList.remove("active");
    }
    el.classList.add("active");
}

// contact form function
function sendMessage() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var msg = document.getElementById("msg").value;

    if (name == "" || email == "" || msg == "") {
        alert("Please fill all the fields!");
        return false;
    }

    alert("Thank you " + name + "! Your message has been sent.");
    document.getElementById("myform").reset();
    return false;
}
