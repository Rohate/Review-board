const usernameInput = document.getElementById("username");
const reviewInput = document.getElementById("reviewInput");
const ratingInput = document.getElementById("rating");
const addReviewBtn = document.getElementById("addReviewBtn");
const reviewsContainer = document.getElementById("reviewsContainer");
const toggleDarkMode = document.getElementById("toggleDarkMode");

window.onload = () => {
    const savedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    savedReviews.forEach(review => addReviewToDOM(review));
};

addReviewBtn.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const comment = reviewInput.value.trim();
    const rating = ratingInput.value;

    if (!username || !comment || !rating) {
        alert("Please enter username, review and rating.");
        return;
    }

    const reviewObj = {
        id: Date.now(),
        username,
        comment,
        rating,
        time: new Date().toLocaleString()
    };

    addReviewToDOM(reviewObj);

    const savedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    savedReviews.push(reviewObj);
    localStorage.setItem("reviews", JSON.stringify(savedReviews));

    usernameInput.value = "";
    reviewInput.value = "";
    ratingInput.value = "";
});

function addReviewToDOM(review) {
    const card = document.createElement("div");
    card.className = "review-card";
    card.setAttribute("data-id", review.id);

    card.innerHTML = `
        <div class="review-header">
            ${review.username} — ${review.rating}
            <button class="delete-btn">Delete</button>
        </div>
        <div class="review-time">${review.time}</div>
        <p>${review.comment}</p>
    `;

    card.querySelector(".delete-btn").addEventListener("click", () => deleteReview(review.id, card));
    reviewsContainer.prepend(card);
}

function deleteReview(id, cardElement) {
    cardElement.remove();
    let savedReviews = JSON.parse(localStorage.getItem("reviews")) || [];
    savedReviews = savedReviews.filter(r => r.id !== id);
    localStorage.setItem("reviews", JSON.stringify(savedReviews));
}

// Dark Mode Toggle
toggleDarkMode.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleDarkMode.textContent =
        document.body.classList.contains("dark")
            ? "Toggle Light Mode"
            : "Toggle Dark Mode";
});
