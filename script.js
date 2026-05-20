
function updateDateTime() {
    const now = new Date();

    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    const dateElement = document.getElementById("currentDate");
    const timeElement = document.getElementById("currentTime");

    if (dateElement) dateElement.innerText = date;
    if (timeElement) timeElement.innerText = time;
}

setInterval(updateDateTime, 1000);
updateDateTime();



document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("feedbackForm");

    if (form) {
        displayFeedback();

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const event = document.getElementById("event").value;
            const rating = document.getElementById("rating").value;
            const comments = document.getElementById("comments").value.trim();
            const feedbackMessage = document.getElementById("feedbackMessage");

            
            if (
                name === "" ||
                email === "" ||
                event === "" ||
                rating === "" ||
                comments === ""
            ) {
                feedbackMessage.innerText = "Please fill all fields.";
                feedbackMessage.style.color = "red";
                return;
            }

            
            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
            if (!email.match(emailPattern)) {
                feedbackMessage.innerText = "Enter a valid email.";
                feedbackMessage.style.color = "red";
                return;
            }

            
            const feedback = {
                name,
                email,
                event,
                rating,
                comments
            };

            
            let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
            feedbacks.push(feedback);
            localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

            feedbackMessage.innerText = "Feedback submitted successfully!";
            feedbackMessage.style.color = "green";

            form.reset();

            displayFeedback();
        });
    }
});


function displayFeedback() {
    const feedbackList = document.getElementById("feedbackList");
    const feedbackCount = document.getElementById("feedbackCount");

    if (!feedbackList) return;

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbackList.innerHTML = "";

    feedbackCount.innerText = feedbacks.length;

    feedbacks.forEach(function (fb) {
        const feedbackCard = document.createElement("div");
        feedbackCard.classList.add("card");

        feedbackCard.innerHTML = `
            <h3>${fb.name}</h3>
            <p><strong>Email:</strong> ${fb.email}</p>
            <p><strong>Event:</strong> ${fb.event}</p>
            <p><strong>Rating:</strong> ${fb.rating}/5</p>
            <p><strong>Comments:</strong> ${fb.comments}</p>
        `;

        feedbackList.appendChild(feedbackCard);
    });
}