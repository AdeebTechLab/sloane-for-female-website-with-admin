
/* =========================================
   BLUSH & BLOOM SALON - ADMIN PANEL
========================================= */


/* DOM ELEMENTS */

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
const imagePreview = document.getElementById("image-preview");

const saveProductBtn = document.getElementById("save-product");
const productMessage = document.getElementById("product-message");
const productList = document.getElementById("product-list");

const ordersList = document.getElementById("orders-list");

const whatsappNumber = document.getElementById("whatsapp-number");
const saveWhatsappBtn = document.getElementById("save-whatsapp");
const testWhatsappBtn = document.getElementById("test-whatsapp");
const whatsappMessage = document.getElementById("whatsapp-message");


/* VARIABLES */

let products = [];

let orders = JSON.parse(
    localStorage.getItem("salonOrders") || "[]"
);

let editIndex = null;
let previewURL = null;


/* MESSAGE */

function showMessage(message, color = "green") {

    if (!productMessage) return;

    productMessage.textContent = message;
    productMessage.style.color = color;

}


/* DASHBOARD */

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


/* IMAGE PREVIEW */

if (productImage) {

    productImage.addEventListener("change", function() {

        const file = this.files[0];

        if (imageName) {

            imageName.textContent =
                file ? file.name : "No image selected";

        }

        if (previewURL) {
            URL.revokeObjectURL(previewURL);
            previewURL = null;
        }

        if (file && imagePreview) {

            previewURL = URL.createObjectURL(file);

            imagePreview.src = previewURL;
            imagePreview.style.display = "block";

        } else if (imagePreview) {

            imagePreview.src = "";
            imagePreview.style.display = "none";

        }

    });

}


/* CLEAR FORM */

function clearForm() {

    productName.value = "";
    productPrice.value = "";
    productCategory.value = "";
    productDescription.value = "";
    productImage.value = "";

    if (imageName) {
        imageName.textContent = "No image selected";
    }

    if (imagePreview) {

        imagePreview.src = "";
        imagePreview.style.display = "none";

    }

    if (previewURL) {

        URL.revokeObjectURL(previewURL);
        previewURL = null;

    }

}


/* ADD / UPDATE PRODUCT */

if (saveProductBtn) {

    saveProductBtn.addEventListener("click", async function(e) {

        e.preventDefault();

        const name = productName.value.trim();
        const price = Number(productPrice.value);
        const category = productCategory.value;
        const description = productDescription.value.trim();

        const imageFile = productImage.files[0];

        const existingProduct = products.find(
            product => product.id === editIndex
        );

        const image = imageFile
            ? "images/" + imageFile.name
            : existingProduct?.image || "";

        if (
            !name ||
            !price ||
            price <= 0 ||
            !category ||
            !description ||
            !image
        ) {

            showMessage(
                "Please fill all fields and select an image!",
                "red"
            );

            return;

        }

        saveProductBtn.disabled = true;
        saveProductBtn.textContent = "Saving...";

        try {

            const productData = {
                name,
                price,
                category,
                description,
                image
            };

            if (editIndex !== null) {

                await db.collection("products")
                    .doc(String(editIndex))
                    .update(productData);

                showMessage("Product updated successfully!");

            } else {

                const productId = String(Date.now());

                await db.collection("products")
                    .doc(productId)
                    .set({
                        ...productData,
                        id: productId
                    });

                showMessage("Product added successfully!");

            }

            editIndex = null;

            clearForm();

            saveProductBtn.textContent = "Save Product";

            await loadProducts();

        }

        catch (error) {

            console.error(error);

            showMessage(
                "Error: " + error.message,
                "red"
            );

        }

        finally {

            saveProductBtn.disabled = false;

        }

    });

}


/* LOAD PRODUCTS */
/* LOAD PRODUCTS */
async function loadProducts() {

    // Pehle browser cache se products show karo
    const cachedProducts = JSON.parse(
        localStorage.getItem("salonProductsCache") || "[]"
    );

    if (cachedProducts.length > 0) {
        products = cachedProducts;
        displayProducts();
    } else {
        productList.innerHTML = "<p>Loading products...</p>";
    }

    // Phir Firebase se latest products lao
    try {
        const snapshot = await db.collection("products").get();

        products = snapshot.docs.map(doc => ({
            ...doc.data(),
            id: doc.id
        }));

        // Latest products browser mein save karo
        localStorage.setItem(
            "salonProductsCache",
            JSON.stringify(products)
        );

        displayProducts();

    } catch (error) {
        console.error(error);

        if (cachedProducts.length === 0) {
            productList.innerHTML =
                "<p>Products could not load. Please refresh.</p>";
        }
    }
}

/* DISPLAY PRODUCTS */

function displayProducts() {

    if (!productList) return;

    productList.innerHTML = "";

    if (products.length === 0) {

        productList.innerHTML =
            "<p>No products added yet.</p>";

        updateDashboard();

        return;

    }

    products.forEach((product, index) => {

        const card = document.createElement("div");

        card.className = "admin-product-card";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;

        const heading = document.createElement("h3");

        heading.textContent = product.name;

        const price = document.createElement("p");

        price.textContent =
            "PKR " +
            Number(product.price).toLocaleString("en-PK");

        const category = document.createElement("p");

        category.textContent = product.category;

        const description = document.createElement("p");

        description.textContent = product.description;

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editProduct(index);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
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


/* EDIT PRODUCT */

function editProduct(index) {

    const product = products[index];

    if (!product) return;

    productName.value = product.name;
    productPrice.value = product.price;
    productCategory.value = product.category;
    productDescription.value = product.description;

    productImage.value = "";

    editIndex = product.id;

    saveProductBtn.textContent = "Update Product";

    if (imageName) {
        imageName.textContent =
            "Current image: " + product.image;
    }

    if (imagePreview) {

        imagePreview.src = product.image;
        imagePreview.style.display = "block";

    }

    showMessage("Update the details and save.");

    productName.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* DELETE PRODUCT */

async function deleteProduct(index) {
    const product = products[index];
    if (!product) return;

    const card = productList.children[index];

    // Remove previous confirmation if present
    const oldConfirm = card.querySelector(".delete-confirm");
    if (oldConfirm) return;

    const confirmBox = document.createElement("div");
    confirmBox.className = "delete-confirm";

    confirmBox.innerHTML = `
        <p>Are you sure you want to delete this product?</p>
        <button class="confirm-yes">Yes, Delete</button>
        <button class="confirm-no">Cancel</button>
    `;

    card.appendChild(confirmBox);

    confirmBox.querySelector(".confirm-yes").addEventListener("click", async function() {
        try {
            this.disabled = true;
            this.textContent = "Deleting...";

            await db.collection("products").doc(String(product.id)).delete();

            if (editIndex === product.id) {
                editIndex = null;
                clearForm();
                saveProductBtn.textContent = "Save Product";
            }

            await loadProducts();
            showMessage("Product deleted successfully!");
        } catch (error) {
            console.error(error);
            showMessage("Delete failed: " + error.message, "red");
        }
    });

    confirmBox.querySelector(".confirm-no").addEventListener("click", function() {
        confirmBox.remove();
    });
}

/* DISPLAY ORDERS */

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

        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        ["Pending", "Confirmed", "Delivered", "Cancelled"]
            .forEach(status => {

                const option = document.createElement("option");

                option.value = status;
                option.textContent = status;

                if ((order.status || "Pending") === status) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);

            });

        statusSelect.addEventListener("change", function() {

            orders[index].status = this.value;

            localStorage.setItem(
                "salonOrders",
                JSON.stringify(orders)
            );

        });

        statusCell.appendChild(statusSelect);

        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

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


/* WHATSAPP SETTINGS */

if (whatsappNumber) {

    whatsappNumber.value =
        localStorage.getItem("salonWhatsappNumber") || "";

}


if (saveWhatsappBtn) {

    saveWhatsappBtn.addEventListener("click", function() {

        const number =
            whatsappNumber.value.replace(/\D/g, "");

        if (!/^92\d{10}$/.test(number)) {

            if (whatsappMessage) {

                whatsappMessage.textContent =
                    "Enter a valid Pakistani number, e.g. 923001234567";

                whatsappMessage.style.color = "red";

            }

            return;

        }

        localStorage.setItem("salonWhatsappNumber", number);

        if (whatsappMessage) {

            whatsappMessage.textContent =
                "WhatsApp number saved successfully!";

            whatsappMessage.style.color = "green";

        }

    });

}


if (testWhatsappBtn) {

    testWhatsappBtn.addEventListener("click", function() {

        const number =
            localStorage.getItem("salonWhatsappNumber");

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


/* INITIAL LOAD */

loadProducts();

displayOrders();

updateDashboard();
