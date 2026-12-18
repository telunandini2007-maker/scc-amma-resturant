let cart = JSON.parse(localStorage.getItem("restaurantCart")) || [];


/* ================= CART ================= */

function saveCart() {

    localStorage.setItem(
        "restaurantCart",
        JSON.stringify(cart)
    );

}


function addToCart(name, price) {

    let existingItem = cart.find(
        item => item.name === name
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    saveCart();

    displayCart();

    alert(name + " added to cart!");

}


function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}


function increaseQuantity(index) {

    cart[index].quantity++;

    saveCart();

    displayCart();

}


function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    saveCart();

    displayCart();

}


/* ================= DISPLAY CART ================= */

function displayCart() {

    let cartItems =
        document.getElementById("cartItems");

    let subtotal = 0;

    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

    }

    cart.forEach(function(item, index) {

        let itemTotal =
            item.price * item.quantity;

        subtotal += itemTotal;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <br>

                    ₹${item.price} × ${item.quantity}

                </div>

                <div>

                    <button
                        onclick="decreaseQuantity(${index})">
                        −
                    </button>

                    <button
                        onclick="increaseQuantity(${index})">
                        +
                    </button>

                    <button
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    let gst = subtotal * 0.05;

    let total = subtotal + gst;


    document.getElementById("subtotal")
        .innerText = subtotal.toFixed(2);

    document.getElementById("gst")
        .innerText = gst.toFixed(2);

    document.getElementById("total")
        .innerText = total.toFixed(2);

    document.getElementById("cartCount")
        .innerText = count;

}


/* ================= MENU FILTER ================= */

function filterMenu(category) {

    let foods =
        document.querySelectorAll(".food-card");

    foods.forEach(function(food) {

        if (
            category === "all" ||
            food.classList.contains(category)
        ) {

            food.style.display = "block";

        } else {

            food.style.display = "none";

        }

    });

}


/* ================= ORDER FORM ================= */

function openOrderForm() {

    if (cart.length === 0) {

        alert(
            "Please add food to your cart first."
        );

        return;

    }

    document
        .getElementById("orderForm")
        .classList.remove("hidden");

    document
        .getElementById("orderForm")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function placeOrder(event) {

    event.preventDefault();

    let name =
        document.getElementById("customerName").value;

    let phone =
        document.getElementById("customerPhone").value;

    let payment =
        document.getElementById("paymentMethod").value;

    let total =
        document.getElementById("total").innerText;


    let orderNumber =
        "FP" + Math.floor(
            10000 + Math.random() * 90000
        );


    alert(
        "ORDER CONFIRMED!\n\n" +

        "Order ID: " + orderNumber + "\n" +

        "Customer: " + name + "\n" +

        "Phone: " + phone + "\n" +

        "Payment: " + payment + "\n" +

        "Total: ₹" + total
    );


    cart = [];

    saveCart();

    displayCart();

    document
        .getElementById("orderForm")
        .classList.add("hidden");

    event.target.reset();

}


/* ================= TABLE BOOKING ================= */

function bookTable(event) {

    event.preventDefault();

    let name =
        document.getElementById("bookingName").value;

    let date =
        document.getElementById("bookingDate").value;

    let time =
        document.getElementById("bookingTime").value;

    let guests =
        document.getElementById("guests").value;


    let bookingID =
        "TB" + Math.floor(
            10000 + Math.random() * 90000
        );


    alert(
        "TABLE RESERVED SUCCESSFULLY!\n\n" +

        "Booking ID: " + bookingID + "\n" +

        "Name: " + name + "\n" +

        "Date: " + date + "\n" +

        "Time: " + time + "\n" +

        "Guests: " + guests
    );


    event.target.reset();

}


/* ================= START APPLICATION ================= */

displayCart();