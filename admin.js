
/* =========================================
   BLUSH & BLOOM SALON - ADMIN PANEL
   Products + Description + Orders + WhatsApp
========================================= */


/* =========================================
   DOM ELEMENTS
========================================= */

const totalOrders = document.getElementById("total-orders");
const totalProducts = document.getElementById("total-products");
const totalBookings = document.getElementById("total-bookings");
const totalCustomers = document.getElementById("total-customers");

const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productCategory = document.getElementById("product-category");
const productDescription = document.getElementById("product-description");
const productImage = document.getElementById("product-image");

const imageName = document.getElementById("image-name");
const saveProductBtn = document.getElementById("save-product");
const productMessage = document.getElementById("product-message");
const productList = document.getElementById("product-list");

const ordersList = document.getElementById("orders-list");

// WHATSAPP ELEMENTS
const whatsappNumber = document.getElementById("whatsapp-number");
const saveWhatsappBtn = document.getElementById("save-whatsapp");
const testWhatsappBtn = document.getElementById("test-whatsapp");
const whatsappMessage = document.getElementById("whatsapp-message");


/* =========================================
   LOCAL STORAGE
========================================= */

let products = JSON.parse(localStorage.getItem("salonProducts")) || [];
let orders = JSON.parse(localStorage.getItem("salonOrders")) || [];

let editIndex = -1;


/* =========================================
   MESSAGE
========================================= */

function showMessage(message, color = "green") {

    if (!productMessage) return;

    productMessage.textContent = message;
    productMessage.style.color = color;

}


/* =========================================
   DASHBOARD
========================================= */

function updateDashboard() {

    if (totalProducts) {
        totalProducts.textContent = products.length;
    }

    if (totalOrders) {
        totalOrders.textContent = orders.length;
    }

    if (totalBookings) {

        const bookings = JSON.parse(
            localStorage.getItem("salonBookings") || "[]"
        );

        totalBookings.textContent = bookings.length;
    }

    if (totalCustomers) {

        const customers = JSON.parse(
            localStorage.getItem("salonCustomers") || "[]"
        );

        totalCustomers.textContent = customers.length;
    }

}


/* =========================================
   IMAGE FILE NAME
========================================= */

if (productImage) {

    productImage.addEventListener("change", function () {

        if (imageName) {

            imageName.textContent =
                this.files[0]?.name || "No image selected";

        }

    });

}


/* =========================================
   ADD / UPDATE PRODUCT
========================================= */

if (saveProductBtn) {

    saveProductBtn.addEventListener("click", function (e) {

        e.preventDefault();

        const name = productName.value.trim();
        const price = Number(productPrice.value);
        const category = productCategory.value;
        const description = productDescription.value.trim();
        const file = productImage.files[0];


        // VALIDATION

        if (
            !name ||
            !price ||
            price <= 0 ||
            !category ||
            !description
        ) {

            showMessage(
                "Please enter all product details!",
                "red"
            );

            return;
        }


        // UPDATE PRODUCT FUNCTION

        function saveUpdatedProduct(image) {

            products[editIndex].name = name;
            products[editIndex].price = price;
            products[editIndex].category = category;
            products[editIndex].description = description;

            if (image) {
                products[editIndex].image = image;
            }

            try {

                localStorage.setItem(
                    "salonProducts",
                    JSON.stringify(products)
                );

                editIndex = -1;

                saveProductBtn.textContent = "Save Product";

                clearForm();

                displayProducts();

                showMessage("Product updated successfully!");

            } catch (error) {

                showMessage(
                    "Storage full! Try a smaller image.",
                    "red"
                );

            }

        }


        // EDIT EXISTING PRODUCT

        if (editIndex !== -1) {

            if (file) {

                const reader = new FileReader();

                reader.onload = function () {

                    saveUpdatedProduct(reader.result);

                };

                reader.onerror = function () {

                    showMessage("Image could not be loaded.", "red");

                };

                reader.readAsDataURL(file);

            } else {

                saveUpdatedProduct(null);

            }

            return;
        }


        // ADD NEW PRODUCT

        if (!file) {

            showMessage(
                "Please select a product image!",
                "red"
            );

            return;
        }


        const reader = new FileReader();

        reader.onload = function () {

            const newProduct = {

                id: Date.now(),

                name: name,

                price: price,

                category: category,

                description: description,

                image: reader.result

            };


            products.push(newProduct);

            try {

                localStorage.setItem(
                    "salonProducts",
                    JSON.stringify(products)
                );

                clearForm();

                displayProducts();

                showMessage("Product added successfully!");

            } catch (error) {

                products.pop();

                showMessage(
                    "Storage full! Try a smaller image.",
                    "red"
                );

            }

        };


        reader.onerror = function () {

            showMessage("Image could not be loaded.", "red");

        };

        reader.readAsDataURL(file);

    });

}


/* =========================================
   CLEAR PRODUCT FORM
========================================= */

function clearForm() {

    if (productName) {
        productName.value = "";
    }

    if (productPrice) {
        productPrice.value = "";
    }

    if (productCategory) {
        productCategory.value = "";
    }

    if (productDescription) {
        productDescription.value = "";
    }

    if (productImage) {
        productImage.value = "";
    }

    if (imageName) {
        imageName.textContent = "No image selected";
    }

}


/* =========================================
   DISPLAY PRODUCTS
========================================= */

function displayProducts() {

    if (!productList) return;

    productList.innerHTML = "";

    if (products.length === 0) {

        productList.innerHTML =
            "<p>No products added yet.</p>";

    }


    products.forEach((product, index) => {

        const card = document.createElement("div");

        card.className = "admin-product-card";


        // PRODUCT IMAGE

        const image = document.createElement("img");

        image.src = product.image;

        image.alt = product.name;


        // PRODUCT NAME

        const heading = document.createElement("h3");

        heading.textContent = product.name;


        // PRODUCT PRICE

        const price = document.createElement("p");

        price.textContent =
            "PKR " + Number(product.price).toLocaleString("en-PK");


        // PRODUCT CATEGORY

        const category = document.createElement("p");

        category.textContent = product.category || "beauty";


        // PRODUCT DESCRIPTION

        const description = document.createElement("p");

        description.className = "admin-product-description";

        description.textContent =
            product.description || "No description added.";


        // EDIT BUTTON

        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.innerHTML =
            '<i class="fa-solid fa-pen"></i> Edit';

        editButton.addEventListener("click", () => {

            editProduct(index);

        });


        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.innerHTML =
            '<i class="fa-solid fa-trash"></i> Delete';

        deleteButton.addEventListener("click", () => {

            deleteProduct(index);

        });


        card.append(
            image,
            heading,
            price,
            category,
            description,
            editButton,
            deleteButton
        );

        productList.appendChild(card);

    });


    updateDashboard();

}


/* =========================================
   EDIT PRODUCT
========================================= */

function editProduct(index) {

    const product = products[index];

    if (!product) return;


    productName.value = product.name;

    productPrice.value = product.price;

    productCategory.value = product.category || "beauty";

    productDescription.value = product.description || "";


    editIndex = index;

    saveProductBtn.textContent = "Update Product";


    if (imageName) {

        imageName.textContent =
            "Current image: " + product.name;

    }


    showMessage(
        "Edit product details and click Update Product."
    );


    productName.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


/* =========================================
   DELETE PRODUCT
========================================= */

function deleteProduct(index) {

    if (!confirm("Are you sure you want to delete this product?")) {

        return;

    }


    products.splice(index, 1);


    localStorage.setItem(
        "salonProducts",
        JSON.stringify(products)
    );


    if (editIndex === index) {

        editIndex = -1;

        saveProductBtn.textContent = "Save Product";

        clearForm();

    }

    else if (editIndex > index) {

        editIndex--;

    }


    displayProducts();

    showMessage("Product deleted successfully!");

}


/* =========================================
   DISPLAY ORDERS
========================================= */

function displayOrders() {

    if (!ordersList) return;


    orders = JSON.parse(
        localStorage.getItem("salonOrders") || "[]"
    );


    ordersList.innerHTML = "";


    if (orders.length === 0) {

        ordersList.innerHTML =
            '<tr><td colspan="6">No orders available.</td></tr>';

        updateDashboard();

        return;

    }


    orders.forEach((order, index) => {

        const row = document.createElement("tr");


        // ORDER INFORMATION

        const values = [

            order.id || index + 1,

            order.customer || order.name || "Customer",

            order.product || order.title || "Product",

            order.price || 0

        ];


        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        // ORDER STATUS

        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");


        ["Pending", "Confirmed", "Delivered", "Cancelled"].forEach(status => {

            const option = document.createElement("option");

            option.value = status;

            option.textContent = status;


            if ((order.status || "Pending") === status) {

                option.selected = true;

            }

            statusSelect.appendChild(option);

        });


        statusSelect.addEventListener("change", function () {

            orders[index].status = this.value;

            localStorage.setItem(
                "salonOrders",
                JSON.stringify(orders)
            );

        });


        statusCell.appendChild(statusSelect);

        row.appendChild(statusCell);


        // DELETE ORDER

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";


        deleteButton.addEventListener("click", function () {

            if (!confirm("Delete this order?")) return;


            orders.splice(index, 1);


            localStorage.setItem(
                "salonOrders",
                JSON.stringify(orders)
            );


            displayOrders();

        });


        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        ordersList.appendChild(row);

    });


    updateDashboard();

}


/* =========================================
   WHATSAPP SETTINGS
========================================= */

// LOAD SAVED NUMBER

if (whatsappNumber) {

    whatsappNumber.value =
        localStorage.getItem("salonWhatsappNumber") || "";

}


// SAVE WHATSAPP NUMBER

if (saveWhatsappBtn) {

    saveWhatsappBtn.addEventListener("click", function () {

        const number = whatsappNumber.value.replace(/\D/g, "");


        if (!/^92\d{10}$/.test(number)) {

            if (whatsappMessage) {

                whatsappMessage.textContent =
                    "Enter a valid Pakistani number, e.g. 923001234567";

                whatsappMessage.style.color = "red";

            }

            return;

        }


        localStorage.setItem(
            "salonWhatsappNumber",
            number
        );


        if (whatsappMessage) {

            whatsappMessage.textContent =
                "WhatsApp number saved successfully!";

            whatsappMessage.style.color = "green";

        }

    });

}


// TEST WHATSAPP

if (testWhatsappBtn) {

    testWhatsappBtn.addEventListener("click", function () {

        const number = localStorage.getItem("salonWhatsappNumber");


        if (!number) {

            if (whatsappMessage) {

                whatsappMessage.textContent =
                    "Please save your WhatsApp number first.";

                whatsappMessage.style.color = "red";

            }

            return;

        }


        const message =
            "Hello! This is a test message from Blush & Bloom Salon.";


        const url =
            "https://wa.me/" + number +
            "?text=" + encodeURIComponent(message);


        window.open(url, "_blank");

    });

}


/* =========================================
   INITIAL LOAD
========================================= */

displayProducts();

displayOrders();

updateDashboard();
