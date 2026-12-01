
/* =====================================================
   BLUSH & BLOOM SALON - HOME PRODUCT JAVASCRIPT
===================================================== */


/* =====================================================
   1. HOME PAGE IMAGE SLIDER
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("shop-slider-track");
    const dotsBox = document.getElementById("shop-dots");
    const prevBtn = document.getElementById("shop-prev");
    const nextBtn = document.getElementById("shop-next");
    const slider = document.getElementById("shop-slider");

    if (track && dotsBox) {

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

        track.innerHTML = slides.map(function (slide, index) {
            return `
                <div class="shop-slide">
                    <img
                        src="${slide.src}"
                        alt="${slide.alt}"
                        loading="${index === 0 ? "eager" : "lazy"}"
                        decoding="async"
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

        function showSlide(index) {

            currentIndex = (index + slides.length) % slides.length;

            track.style.transform =
                `translateX(-${currentIndex * 100}%)`;

            dotsBox.querySelectorAll(".shop-dot").forEach(
                function (dot, dotIndex) {
                    dot.classList.toggle(
                        "active",
                        dotIndex === currentIndex
                    );
                }
            );
        }

        function stopAutoPlay() {
            clearInterval(autoPlayId);
        }

        function startAutoPlay() {
            stopAutoPlay();

            autoPlayId = setInterval(function () {
                showSlide(currentIndex + 1);
            }, 2200);
        }

        dotsBox.querySelectorAll(".shop-dot").forEach(
            function (dot, index) {
                dot.addEventListener("click", function () {
                    showSlide(index);
                    startAutoPlay();
                });
            }
        );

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
    }


    /* =====================================================
       2. SHOP PAGE
    ===================================================== */

    const API_URL = "https://dummyjson.com/products?limit=0";
    const PKR_RATE = 280;

    const grid = document.getElementById("products-grid");
    const status = document.getElementById("product-status");
    const searchInput = document.getElementById("product-search");
    const filterBox = document.getElementById("category-filters");
    const cartCount = document.getElementById("cart-count");

    if (!grid || !status || !searchInput || !filterBox) return;

    let allProducts = [];
    let activeCategory = "all";
    let searchTerm = "";


    /* =====================================================
       3. CART
    ===================================================== */

    function getCart() {
        try {
            return JSON.parse(
                localStorage.getItem("blushBloomCart")
            ) || [];
        } catch (error) {
            console.error("Cart error:", error);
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


    /* =====================================================
       4. HELPER FUNCTIONS
    ===================================================== */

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


    /* =====================================================
       5. FIREBASE ADMIN PRODUCTS
    ===================================================== */

    async function getAdminProducts() {

        try {

            if (typeof db === "undefined") {
                throw new Error("Firebase database is not initialized.");
            }

            const snapshot = await db
                .collection("products")
                .get();

            return snapshot.docs.map(function (doc) {

                const product = doc.data();

                return {
                    cartId: "admin-" + doc.id,
                    id: doc.id,
                    title: product.name || "Beauty Product",
                    description: product.description || "No description available.",
                    category: product.category || "beauty",
                    price: Number(product.price) || 0,
                    image: product.image || "",
                    isAdminProduct: true
                };
            });

        } catch (error) {

            console.error("Firebase products error:", error);
            return [];
        }
    }


    /* =====================================================
       6. DISPLAY PRODUCTS
    ===================================================== */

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

            const searchMatch =
                searchableText.includes(searchTerm);

            return categoryMatch && searchMatch;
        });

        if (filteredProducts.length === 0) {

            status.textContent = allProducts.length === 0
                ? "No products available right now."
                : "0 products found";

            grid.innerHTML = `
                <div class="empty-message">
                    No products found. Try another search or category.
                </div>
            `;

            return;
        }

        status.textContent =
            filteredProducts.length + " products found";

        grid.innerHTML = filteredProducts.map(function (product, index) {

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
                            loading="${index < 8 ? "eager" : "lazy"}"
                            decoding="async"
                        >

                    </div>

                    <div class="product-info">

                        <span class="product-category">
                            ${category}
                        </span>

                        <h3>${title}</h3>

                        <p>${description}</p>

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


    /* =====================================================
       7. ADD TO CART
    ===================================================== */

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


    /* =====================================================
       8. CATEGORY FILTER
    ===================================================== */

    filterBox.addEventListener("click", function (event) {

        const button = event.target.closest(".category-btn");

        if (!button) return;

        filterBox.querySelectorAll(".category-btn").forEach(
            function (item) {
                item.classList.toggle("active", item === button);
            }
        );

        activeCategory = button.dataset.category || "all";

        displayProducts();
    });


    /* =====================================================
       9. SEARCH PRODUCTS
    ===================================================== */

    searchInput.addEventListener("input", function () {

        searchTerm = searchInput.value.trim().toLowerCase();

        displayProducts();
    });


    /* =====================================================
       10. CART BUTTON EVENT
    ===================================================== */

    grid.addEventListener("click", function (event) {

        const button = event.target.closest(".add-cart-btn");

        if (button) {
            addToCart(button.dataset.productId);
        }
    });


    /* =====================================================
       11. API PRODUCTS
    ===================================================== */

    async function fetchAPIProducts() {

        try {

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("API request failed: " + response.status);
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

            return beautyProducts.map(function (product) {

                return {
                    ...product,
                    cartId: "api-" + product.id,
                    isAdminProduct: false
                };
            });

        } catch (error) {

            console.error("API products error:", error);
            return [];
        }
    }


    /* =====================================================
       12. LOAD PRODUCTS
    ===================================================== */

    async function fetchProducts() {

        status.textContent = "";

        try {

            // Firebase products first
            const adminProducts = await getAdminProducts();

            allProducts = adminProducts;

            displayProducts();

            // API products load in background
            fetchAPIProducts().then(function (apiProducts) {

                allProducts = [
                    ...apiProducts,
                    ...adminProducts
                ];

                displayProducts();

            });

        } catch (error) {

            console.error("Products loading error:", error);
            status.textContent = "Unable to load products.";
        }
    }


    /* =====================================================
       13. INITIALIZE
    ===================================================== */

    updateCartCount();

    fetchProducts();

});
