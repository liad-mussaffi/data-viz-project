// Get only the inner cursor element
const innerCursor = document.querySelector(".inner-cursor");

// Function to move the cursor
document.addEventListener("mousemove", (e) => {
    // Inner cursor follows mouse immediately
    innerCursor.style.left = e.pageX + "px";
    innerCursor.style.top = e.pageY + "px";
});

// Function to handle hover effects on links/buttons
const clickable = document.querySelectorAll("a, button, input[type='submit'], .nav-link, .gallery-item, .jewel-hover-btn");

clickable.forEach((item) => {
    item.addEventListener("mouseover", () => {
        innerCursor.classList.add("grow"); // Jewel reacts
    });
    item.addEventListener("mouseleave", () => {
        innerCursor.classList.remove("grow");
    });
});