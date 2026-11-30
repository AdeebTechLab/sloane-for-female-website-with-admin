
// ===============================
// HAMBURGER MENU
// ===============================

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", function () {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuIcon.innerHTML = "✕";
    } else {
        menuIcon.innerHTML = "☰";
    }
});

// Close menu after clicking a link

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuIcon.innerHTML = "☰";
    });
});

// ===============================
// GALLERY IMAGES
// ===============================

const galleryImages = [

    // MIXED GALLERY IMAGES

    { category: "makeup", title: "Bridal Makeup", image: "bridal.webp" },
    { category: "hair", title: "Hair Styling", image: "./images/hair1.webp" },
    { category: "facial", title: "Facial Treatment", image: "./images/facial1.webp" },
    { category: "nails", title: "Nail Art", image: "./images/nail1.webp" },

    { category: "hair", title: "Haircut", image: "./images/hair2.webp" },
    { category: "makeup", title: "Party Makeup", image: "./images/bridal2.webp" },
    { category: "nails", title: "Manicure", image: "./images/nail2.webp" },
    { category: "facial", title: "Skin Care", image: "./images/facial2.webp" },

    { category: "facial", title: "Face Treatment", image: "./images/facial3.webp" },
    { category: "nails", title: "Pedicure", image: "./images/nail3.webp" },
    { category: "makeup", title: "Bridal Look", image: "./images/bridal3.webp" },
    { category: "hair", title: "Hair Blowout", image: "./images/hair3.webp" },

    { category: "nails", title: "Nail Design", image: "./images/Nail4.webp" },
    { category: "facial", title: "Glow Facial", image: "./images/facial4.webp" },
    { category: "hair", title: "Hair Treatment", image: "./images/hair4.webp" },
    { category: "makeup", title: "Glam Makeup", image: "./images/bridal4.webp" }

];


// ===============================
// DISPLAY GALLERY
// ===============================

const galleryContainer = document.getElementById("gallery-container");

function showGalleryImages(images) {

    galleryContainer.innerHTML = "";

    images.forEach(function (item) {

        const galleryCard = document.createElement("div");

        galleryCard.classList.add("gallery-item");

        galleryCard.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-overlay">
                <h3>${item.title}</h3>
            </div>
        `;

        galleryContainer.appendChild(galleryCard);

    });

}


// ===============================
// FILTER BUTTONS
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.category;

        if (selectedCategory === "all") {

            showGalleryImages(galleryImages);

        } else {

            const filteredImages = galleryImages.filter(function (item) {
                return item.category === selectedCategory;
            });

            showGalleryImages(filteredImages);

        }

    });

});


// ===============================
// SHOW ALL IMAGES
// ===============================

showGalleryImages(galleryImages);

const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});



// APPOINTMENT FORM

const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Your appointment has been booked successfully! Thank you for choosing Blush & Bloom Salon. ❤️");

    bookingForm.reset();

});


// SHOP PRODUCTS
// SHOP PRODUCTS

const shopProducts = [

    {
        name: "Glow Face Serum",
        description: "A nourishing face serum that helps hydrate your skin and gives it a fresh, healthy-looking glow.",
        price: 1200,
        image: "./images/serum.jpg"
    },

    {
        name: "Hydrating Face Cream",
        description: "A moisturizing face cream designed to keep your skin soft, smooth and hydrated throughout the day.",
        price: 1500,
        image: "./images/cream.jpg"
    },

    {
        name: "Nourishing Hair Oil",
        description: "A nourishing hair oil that helps care for dry hair and keeps it feeling soft and manageable.",
        price: 1000,
        image: "./images/oil.jpg"
    },

    {
        name: "Gentle Face Wash",
        description: "A gentle daily cleanser that removes dirt and impurities while leaving your skin feeling fresh.",
        price: 850,
        image: "./images/facewash.jpg"
    }

];


















