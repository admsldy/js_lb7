// SLIDER

/* Set default slide indexes for two sliders: */
const slideIndices = {
    popular: 1,
    new: 1
};

/* Call the function below to show the first slides: */
showSlides('popular', 1);
showSlides('new', 1);

/* Increase index by 1 - show the next slide: */
function nextSlide(type) {
    showSlides(type, slideIndices[type] += 1);
}

/* Decrease index by 1 - show the previous slide: */
function previousSlide(type) {
    showSlides(type, slideIndices[type] -= 1);
}

/* Flip function: */
function showSlides(type, n) {

    /* Access elements with class "item" inside a specific slider: */
    const slides = document.querySelectorAll(`.books__slider.${type} .item`);

    /* Check the number of slides: */
    if (n > slides.length) {
        slideIndices[type] = 1;
    }
    if (n < 1) {
        slideIndices[type] = slides.length;
    }

    /* Loop through each slide in a for loop: */
    for (let slide of slides) {
        slide.style.display = "none";
    }

    /* Display the current slide as a flex container of books */
    slides[slideIndices[type] - 1].style.display = "flex";
}
