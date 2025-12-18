// Array with images for the gallery
const galleryImages = [
    { url: 'pack-gallery/packaging1.jpg', title: 'Подарунковий папір' },
    { url: 'pack-gallery/packaging2.jpg', title: 'Преміум-коробка' },
    { url: 'pack-gallery/packaging3.jpg', title: 'Еко-пакування' },
    { url: 'pack-gallery/packaging4.jpg', title: 'Люкс-упаковка' },
    { url: 'pack-gallery/decor1.jpg', title: 'Подарункова стрічка' },
    { url: 'pack-gallery/decor2.jpg', title: 'Листівка з привітанням' },
    { url: 'pack-gallery/decor3.jpg', title: 'Екслібрис' },
    { url: 'pack-gallery/decor4.jpg', title: 'Тематичні закладки' },
];

// Array for storing promises
const promiseArr = [];

// Loop through each image object
for (const item of galleryImages) {
    const promise = new Promise(function (resolve, reject) {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';

        const img = document.createElement('img');
        img.classList.add("picture", "hidden");
        img.src = item.url;
        img.alt = item.title;

        const caption = document.createElement('p');
        caption.className = 'gallery-caption';
        caption.textContent = item.title;

        galleryItem.appendChild(img);
        galleryItem.appendChild(caption);
        document.getElementById('galleryContainer').append(galleryItem);

        img.addEventListener("load", function () {
            resolve();
        });

        img.addEventListener("error", function () {
            reject();
        });
    });

    // Add promise to array
    promiseArr.push(promise);
}

// Wait until all images are loaded
Promise.all(promiseArr).then(
    function () {
        // Hide loader
        document.getElementById('spinner').style.display = 'none';
        // Show gallery
        document.getElementById('galleryContainer').style.display = 'grid';
        // Show all images
        document.querySelectorAll('.picture').forEach(img => {
            img.classList.add("show");
        });
    },
    function () {
        // Hide loader
        document.getElementById('spinner').style.display = 'none';
        alert("Помилка завантаження зображень");
        // Show error
        document.getElementById('galleryContainer').style.display = 'grid';
    }
);