 
var contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.onsubmit = function(event) {

        event.preventDefault();

        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var subject = document.getElementById("subject").value;
        var message = document.getElementById("message").value;

        var formMessage = document.getElementById("formMessage");

        if (name.trim() == "" || email.trim() == "" || subject.trim() == "" || message.trim() == "") {

            formMessage.innerHTML = "Please fill in all fields.";

        } else {

            formMessage.innerHTML = "Thank you! Your message has been received.";

            contactForm.reset();

        }

    };

}
// Babylon Quiz

function checkQuiz() {

    var score = 0;

    for (var i = 1; i <= 5; i++) {

        var answer = document.querySelector(
            'input[name="q' + i + '"]:checked'
        );

        if (answer == null) {

            document.getElementById("quizResult").innerHTML =
                "Please answer all questions.";

            return;
        }

        if (answer.value == "correct") {
            score++;
        }

    }

    document.getElementById("quizResult").innerHTML =
        "Your Score: " + score + " / 5";

}
// Show and Hide Artifact Information

function showInfo(infoId) {

    var info = document.getElementById(infoId);

    if (info.style.display == "block") {

        info.style.display = "none";

    } else {

        info.style.display = "block";

    }

}
// Babylon Gallery

function showGalleryImage(imageName) {

    document.getElementById("largeImage").src = imageName;

    document.getElementById("imageViewer").style.display = "block";

}

function closeGalleryImage() {

    document.getElementById("imageViewer").style.display = "none";

}
// Dark and Light Mode

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// Apply Saved Theme

if (localStorage.getItem("theme") == "dark") {
    document.body.classList.add("dark-mode");
}
