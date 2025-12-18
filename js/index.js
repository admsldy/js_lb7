// DOMContentLoaded — fires when the HTML is fully loaded and parsed
document.addEventListener("DOMContentLoaded", () => {

    // Select main elements from the page
    const showBurger = document.querySelector(".show-burger");
    const hiddenMenu = document.querySelector(".hidden-menu");
    const closeButton = document.querySelector(".hidden-menu .close");
    const catalog = document.querySelector(".catalog");
    const submenu = document.querySelector(".submenu");
    const mainMenu = document.querySelector(".main-menu");
    const back = document.querySelector(".back");

    // Open the menu
    // Triggered when the user clicks the burger button
    showBurger.addEventListener("click", () => {
        hiddenMenu.style.left = '0';                // move menu into view
        showBurger.style.visibility = 'hidden';       // make burger invisible
        showBurger.style.pointerEvents = 'none';      // disable click on burger
    });

    // Close the menu
    // Triggered when the user clicks the close button
    closeButton.addEventListener("click", () => {
        hiddenMenu.style.left = '-250px';           // move menu out of view
        showBurger.style.visibility = 'visible';      // make burger visible again
        showBurger.style.pointerEvents = 'auto';      // enable click on burger
        submenu.classList.remove("active");         // hide submenu
        mainMenu.classList.remove("hidden");        // show main menu
    });

    // Open the submenu (Catalog)
    catalog.addEventListener("click", (e) => {
        e.preventDefault();                         // prevent page reload on link click
        mainMenu.classList.add("hidden");           // hide main menu
        submenu.classList.add("active");            // show submenu
    });

    // Go back to main menu
    back.addEventListener("click", () => {
        submenu.classList.remove("active")          // hide submenu
        mainMenu.classList.remove("hidden");        // show main menu
    });
});

