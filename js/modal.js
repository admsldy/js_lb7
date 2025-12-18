const open_modal = document.querySelectorAll('.book');
const close_modal = document.getElementById('close-modal');
const modal = document.getElementById('book-modal');
const body = document.getElementsByTagName('body')[0];
const modalImg = document.getElementById("modal-img")
const modalTitle = document.getElementById("modal-title")
const modalAuthor = document.getElementById("modal-author")
const modalDescription = document.getElementById("modal-description")
const modalPrice = document.getElementById("modal-price")
const modalStatus = document.getElementById("modal-status")

// Open modal when a book card is clicked
for (let i = 0; i < open_modal.length; i++) {
    open_modal[i].onclick = function () {
        modal.classList.add('modal--active');  // show modal
        body.classList.add('body_block'); // remove scrolling

        let selectedBook = this; // clicked book element

        modalImg.src = selectedBook.querySelector("img").src;
        modalImg.alt = selectedBook.querySelector("img").alt;

        modalTitle.textContent = selectedBook.querySelector(".book__title").textContent;
        modalAuthor.textContent = selectedBook.querySelector(".book__author").textContent;

        modalDescription.textContent = selectedBook.dataset.description;

        modalPrice.textContent = selectedBook.querySelector(".book__price").textContent;
        modalStatus.textContent = selectedBook.querySelector(".book__status").textContent;

    };
}
close_modal.onclick = function () { // click on closing
    modal.classList.remove('modal--active');
    body.classList.remove('body_block'); // return scrolling
};

modal.onclick = function (event) {
    if (event.target === modal) {
        modal.classList.remove('modal--active');
        body.classList.remove('body_block');
    }
};