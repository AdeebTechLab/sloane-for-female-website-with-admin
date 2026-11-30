
/* =====================================================
   BLUSH & BLOOM SALON - PRODUCT JAVASCRIPT

   1. Home Page Automatic Image Slider
   2. Beauty Products API
   3. Admin Panel Products
   4. Search Products
   5. Category Filters
   6. Add To Cart
===================================================== */


/* =====================================================
   HOME PAGE - AUTOMATIC IMAGE SLIDER
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("shop-slider-track");
    const dotsBox = document.getElementById("shop-dots");
    const prevBtn = document.getElementById("shop-prev");
    const nextBtn = document.getElementById("shop-next");
    const slider = document.getElementById("shop-slider");

    if (!track || !dotsBox) return;

    const slides = [

        {
            src: "./images/home-beauty-1.webp",
            alt: "Luxury makeup and foundation collection"
        },

        {
            src: "./images/home-beauty-2.webp",
            alt: "Pink skincare and glow collection"
        },

        {
            src: "./images/home-beauty-3.webp",
            alt: "Elegant rose fragrance bottle"
        }

    ];

    let currentIndex = 0;
    let autoPlayId = null;


    function showSlide(index) {

        currentIndex = (index + slides.length) % slides.length;

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        dotsBox.querySelectorAll(".shop-dot").forEach(function (dot, dotIndex) {

            dot.classList.toggle("active", dotIndex === currentIndex);

        });

    }


    function stopAutoPlay() {

        if (autoPlayId) {
            clearInterval(autoPlayId);
        }

        autoPlayId = null;

    }


    function startAutoPlay() {

        stopAutoPlay();

        autoPlayId = setInterval(function () {

            showSlide(currentIndex + 1);

        }, 2200);

    }


    track.innerHTML = slides.map(function (slide, index) {

        return `
            <div class="shop-slide">

                <img
                    src="${slide.src}"
                    alt="${slide.alt}"
                    ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
                >

            </div>
        `;

    }).join("");


    dotsBox.innerHTML = slides.map(function (_, index) {

        return `
            <button
                class="shop-dot ${index === 0 ? "active" : ""}"
                type="button"
                aria-label="Show image ${index + 1}">
            </button>
        `;

    }).join("");


    dotsBox.querySelectorAll(".shop-dot").forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            showSlide(index);
            startAutoPlay();

        });

    });


    if (prevBtn) {

        prevBtn.addEventListener("click", function () {

            showSlide(currentIndex - 1);
            startAutoPlay();

        });

    }


    if (nextBtn) {

        nextBtn.addEventListener("click", function () {

            showSlide(currentIndex + 1);
            startAutoPlay();

        });

    }


    if (slider) {

        slider.addEventListener("mouseenter", stopAutoPlay);
        slider.addEventListener("mouseleave", startAutoPlay);
        slider.addEventListener("focusin", stopAutoPlay);
        slider.addEventListener("focusout", startAutoPlay);

    }


    showSlide(0);
    startAutoPlay();

});



/* =====================================================
   SHOP PAGE - BEAUTY PRODUCTS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const API_URL = "https://dummyjson.com/products?limit=0";

    const PKR_RATE = 280;


    const grid = document.getElementById("products-grid");
    const status = document.getElementById("product-status");
    const searchInput = document.getElementById("product-search");
    const filterBox = document.getElementById("category-filters");
    const cartCount = document.getElementById("cart-count");


    // Stop if shop elements are not available

    if (!grid || !status || !searchInput || !filterBox) return;


    let allProducts = [];
    let activeCategory = "all";
    let searchTerm = "";



    /* ================= CART ================= */


    function getCart() {

        try {

            return JSON.parse(
                localStorage.getItem("blushBloomCart")
            ) || [];

        } catch (error) {

            return [];

        }

    }


    function updateCartCount() {

        const cart = getCart();

        const count = cart.reduce(function (total, item) {

            return total + (Number(item.quantity) || 0);

        }, 0);

        if (cartCount) {
            cartCount.textContent = count;
        }

    }



    /* ================= HELPER FUNCTIONS ================= */


    function escapeHTML(value = "") {

        return String(value).replace(/[&<>"']/g, function (char) {

            return {

                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"

            }[char];

        });

    }


    function formatPKR(price) {

        return "Rs. " + Math.round(
            Number(price || 0)
        ).toLocaleString("en-PK");

    }


    function getCategoryLabel(category) {

        const labels = {

            beauty: "Makeup & Beauty",
            "skin-care": "Skin Care",
            fragrances: "Fragrance"

        };

        return labels[category] || "Beauty";

    }



    /* ================= LOAD ADMIN PRODUCTS ================= */


    function getAdminProducts() {

        try {

            const savedProducts = JSON.parse(
                localStorage.getItem("salonProducts")
            ) || [];

            return savedProducts.map(function (product, index) {

                return {

                    cartId: "admin-" + (product.id || index),

                    id: product.id || index,

                    title: product.name || "Beauty Product",

                    description: product.description || "No description available.",

                    category: product.category || "beauty",

                    price: Number(product.price) || 0,

                    image: product.image || "",

                    isAdminProduct: true

                };

            });

        } catch (error) {

            console.error("Admin products:", error);

            return [];

        }

    }



    /* ================= DISPLAY PRODUCTS ================= */


    function displayProducts() {

        const filteredProducts = allProducts.filter(function (product) {

            const categoryMatch =
                activeCategory === "all" ||
                product.category === activeCategory;


            const searchableText = `

                ${product.title || ""}

                ${product.description || ""}

                ${product.brand || ""}

            `.toLowerCase();


            const searchMatch = searchableText.includes(searchTerm);

            return categoryMatch && searchMatch;

        });


        status.textContent =
            filteredProducts.length + " products found";


        if (filteredProducts.length === 0) {

            grid.innerHTML = `

                <div class="empty-message">

                    No products found. Try another search or category.

                </div>

            `;

            return;

        }


        grid.innerHTML = filteredProducts.map(function (product) {

            const image =
                product.image ||
                (product.images && product.images[0]) ||
                product.thumbnail ||
                "";


            const title = escapeHTML(
                product.title || "Beauty Product"
            );


            const description = escapeHTML(
                product.description ||
                "A lovely addition to your everyday beauty routine."
            );


            const category = escapeHTML(
                getCategoryLabel(product.category)
            );


            const imageURL = escapeHTML(image);


            // Admin prices are already in PKR.
            // API prices are converted from USD to PKR.

            const finalPrice = product.isAdminProduct
                ? product.price
                : product.price * PKR_RATE;


            const price = formatPKR(finalPrice);


            return `

                <article class="product-card">

                    <div class="product-image">

                        <img
                            src="${imageURL}"
                            alt="${title}"
                            loading="lazy"
                        >

                    </div>


                    <div class="product-info">

                        <span class="product-category">

                            ${category}

                        </span>


                        <h3>

                            ${title}

                        </h3>


                        <p>

                            ${description}

                        </p>


                        <div class="product-bottom">

                            <span class="product-price">

                                ${price}

                            </span>


                            <button
                                class="add-cart-btn"
                                type="button"
                                data-product-id="${escapeHTML(product.cartId)}">

                                <i class="fa-solid fa-bag-shopping"></i>

                                Add to Cart

                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join("");

    }



    /* ================= ADD TO CART ================= */


    function addToCart(productId) {

        const product = allProducts.find(function (item) {

            return String(item.cartId) === String(productId);

        });


        if (!product) return;


        const cart = getCart();


        const existingProduct = cart.find(function (item) {

            return String(item.id) === String(product.cartId);

        });


        const finalPrice = product.isAdminProduct
            ? product.price
            : Math.round(Number(product.price || 0) * PKR_RATE);


        const image =
            product.image ||
            (product.images && product.images[0]) ||
            product.thumbnail ||
            "";


        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;

        } else {

            cart.push({

                id: product.cartId,

                title: product.title,

                price: finalPrice,

                image: image,

                quantity: 1

            });

        }


        try {

            localStorage.setItem(
                "blushBloomCart",
                JSON.stringify(cart)
            );

        } catch (error) {

            alert("Unable to add product. Browser storage may be full.");

            return;

        }


        updateCartCount();


        const button = grid.querySelector(
            `[data-product-id="${CSS.escape(String(productId))}"]`
        );


        if (button) {

            const originalText = button.innerHTML;

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Added';

            button.disabled = true;


            setTimeout(function () {

                button.innerHTML = originalText;

                button.disabled = false;

            }, 1000);

        }

    }



    /* ================= CATEGORY FILTER ================= */


    filterBox.addEventListener("click", function (event) {

        const button = event.target.closest(".category-btn");

        if (!button) return;


        filterBox.querySelectorAll(".category-btn").forEach(function (item) {

            item.classList.toggle(
                "active",
                item === button
            );

        });


        activeCategory = button.dataset.category || "all";

        displayProducts();

    });



    /* ================= SEARCH PRODUCTS ================= */


    searchInput.addEventListener("input", function () {

        searchTerm = searchInput.value.trim().toLowerCase();

        displayProducts();

    });



    /* ================= CART BUTTON EVENT ================= */


    grid.addEventListener("click", function (event) {

        const button = event.target.closest(".add-cart-btn");

        if (button) {

            addToCart(button.dataset.productId);

        }

    });



    /* ================= FETCH API PRODUCTS ================= */


    async function fetchProducts() {

        status.textContent = "Loading beauty products...";


        // Load admin products first.
        // They will still appear if the API is unavailable.

        const adminProducts = getAdminProducts();


        try {

            const response = await fetch(API_URL);

            if (!response.ok) {

                throw new Error("API request failed");

            }


            const data = await response.json();


            const apiProducts = Array.isArray(data.products)
                ? data.products
                : [];


            const beautyProducts = apiProducts.filter(function (product) {

                return [

                    "beauty",
                    "skin-care",
                    "fragrances"

                ].includes(
                    String(product.category || "").toLowerCase()
                );

            });


            // Give API products unique cart IDs

            const formattedAPIProducts = beautyProducts.map(function (product) {

                return {

                    ...product,

                    cartId: "api-" + product.id,

                    isAdminProduct: false

                };

            });


            // Combine API products and Admin products

            allProducts = [
                ...formattedAPIProducts,
                ...adminProducts
            ];


            displayProducts();


        } catch (error) {

            console.error("Shop products:", error);


            // Show admin products even if API fails

            allProducts = adminProducts;

            if (adminProducts.length > 0) {

                displayProducts();

                status.textContent =
                    "Showing your salon products. Online products are unavailable.";

            } else {

                status.textContent =
                    "Products could not be loaded. Please check your internet connection.";

                status.classList.add("api-error");

                grid.innerHTML = "";

            }

        }

    }



    /* ================= INITIALIZE ================= */


    updateCartCount();

    fetchProducts();

});
