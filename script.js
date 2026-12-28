let form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
        } else {
            alert("Thank you! Your message has been sent successfully.");
            this.reset();
        }
    });
}

let colorButton = document.getElementById("changeColor");

if (colorButton) {
    colorButton.addEventListener("click", function() {
        document.body.style.backgroundColor = "pink";
    });
}

let moreButton = document.getElementById("showMore");

if (moreButton) {
    moreButton.addEventListener("click", function() {
        let info = document.getElementById("moreInfo");

        if (info.style.display === "none") {
            info.style.display = "block";
            this.textContent = "Show Less";
        } else {
            info.style.display = "none";
            this.textContent = "Show More";
        }
    });
}