const openButton = document.getElementById("open-letter");
const closeButton = document.getElementById("close-letter");
const letter = document.getElementById("letter");
const preview = document.getElementById("preview");

openButton.addEventListener("click", function() {

    letter.hidden = false;
    preview.hidden = true;
    openButton.hidden = true;

    letter.scrollIntoView({
        behavior: "smooth"
    });

});

closeButton.addEventListener("click", function() {

    letter.hidden = true;
    preview.hidden = false;
    openButton.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const wishButton = document.getElementById("wish-button");
const flame = document.getElementById("flame");
const wishMessage = document.getElementById("wish-message");

wishButton.addEventListener("click", function() {

    flame.classList.add("extinguished");

    wishMessage.textContent =
        "May all your wishes come true, my baby. ♡";

    wishButton.textContent = "Wish Made!";
    wishButton.disabled = true;

});
