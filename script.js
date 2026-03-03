let currentRating = 0;

// Star Rating Logic
const stars = document.querySelectorAll('#starContainer i');
stars.forEach(star => {
    star.addEventListener('click', function() {
        currentRating = this.getAttribute('data-value');
        updateStars(currentRating);
    });
});

function updateStars(val) {
    stars.forEach(star => {
        if (star.getAttribute('data-value') <= val) {
            star.classList.replace('fa-regular', 'fa-solid');
            star.classList.add('active');
        } else {
            star.classList.replace('fa-solid', 'fa-regular');
            star.classList.remove('active');
        }
    });
}

// WhatsApp Function
function sendWhatsapp() {
    const phoneNumber = "917639854904"; // Client's number with country code
    const name = document.getElementById('name').value;
    const message = document.getElementById('msg').value;
    const ratingStr = currentRating > 0 ? "⭐".repeat(currentRating) : "No rating";

    if (!name || !message) {
        alert("Please fill in your name and feedback.");
        return;
    }

    const encodedText = encodeURIComponent(
        `*New Feedback for Lora Cafe*\n\n` +
        `*Customer Name:* ${name}\n` +
        `*Rating:* ${ratingStr}\n` +
        `*Feedback:* ${message}`
    );

    const waURL = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    window.open(waURL, '_blank').focus();
}