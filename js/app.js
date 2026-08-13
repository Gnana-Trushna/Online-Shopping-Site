const loggedInUser =
    JSON.parse(
        localStorage.getItem("loggedInUser")
    );


if (!loggedInUser) {

    window.location.href = "index.html";

}

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];


let favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];



const productGrid =
    document.getElementById("productGrid");

const searchInput =
    document.getElementById("searchInput");

const productCount =
    document.getElementById("productCount");

const noProducts =
    document.getElementById("noProducts");

function displayProducts(productList) {

    productGrid.innerHTML = "";


    if (productList.length === 0) {

        noProducts.style.display = "block";

        productCount.textContent = "0 products";

        return;

    }


    noProducts.style.display = "none";


    productCount.textContent =
        `${productList.length} products`;


    productList.forEach(product => {

        const cartProduct =
            cart.find(
                item => item.id === product.id
            );


        const quantity =
            cartProduct ? cartProduct.quantity : 0;


        const isFavorite =
            favorites.includes(product.id);


        const card =
            document.createElement("div");

        card.className = "product-card";


        card.innerHTML = `

            <div class="product-image-container">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                >

                <button
                    class="favorite-product ${isFavorite ? "active" : ""}"
                    onclick="toggleFavorite(${product.id})"
                >
                    ${isFavorite ? "❤️" : "♡"}
                </button>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>
                    ${product.name}
                </h3>

                <div class="rating">
                    ⭐ ${product.rating}
                </div>

                <div class="product-bottom">

                    <div>

                        <span class="price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </span>

                    </div>

                    <button
                        class="add-cart-btn"
                        onclick="addToCart(${product.id})"
                    >
                        🛒 ${quantity > 0 ? quantity : "Add"}
                    </button>

                </div>

            </div>
        `;


        productGrid.appendChild(card);

    });

}


function addToCart(productId) {

    const existingProduct =
        cart.find(
            item => item.id === productId
        );


    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({

            id: productId,
            quantity: 1

        });

    }


    saveCart();

    displayProducts(getFilteredProducts());

}


function decreaseQuantity(productId) {

    const item =
        cart.find(
            item => item.id === productId
        );


    if (!item) return;


    item.quantity -= 1;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item => item.id !== productId
            );

    }


    saveCart();

}


function removeFromCart(productId) {

    cart =
        cart.filter(
            item => item.id !== productId
        );


    saveCart();

}


function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    displayCart();

}

function updateCartCount() {

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    document.getElementById(
        "cartCount"
    ).textContent = count;

}


function toggleFavorite(productId) {

    if (favorites.includes(productId)) {

        favorites =
            favorites.filter(
                id => id !== productId
            );

    } else {

        favorites.push(productId);

    }


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    updateFavoriteCount();

    displayProducts(
        getFilteredProducts()
    );

}


function updateFavoriteCount() {

    document.getElementById(
        "favoriteCount"
    ).textContent =
        favorites.length;

}

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    const emptyCart =
        document.getElementById("emptyCart");

    const billSection =
        document.getElementById("billSection");


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        emptyCart.style.display = "flex";

        billSection.style.display = "none";

        return;

    }


    emptyCart.style.display = "none";

    billSection.style.display = "block";


    cart.forEach(cartItem => {

        const product =
            products.find(
                p => p.id === cartItem.id
            );


        if (!product) return;


        const cartRow =
            document.createElement("div");

        cartRow.className = "cart-item";


        cartRow.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="cart-item-info">

                <h4>
                    ${product.name}
                </h4>

                <p>
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <div class="quantity-controls">

                    <button
                        onclick="decreaseQuantity(${product.id})"
                    >
                        −
                    </button>

                    <span>
                        ${cartItem.quantity}
                    </span>

                    <button
                        onclick="addToCart(${product.id})"
                    >
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${product.id})"
            >
                🗑️
            </button>

        `;


        cartItems.appendChild(cartRow);

    });


    calculateBill();

}


function calculateBill() {

    let subtotal = 0;


    cart.forEach(item => {

        const product =
            products.find(
                p => p.id === item.id
            );


        if (product) {

            subtotal +=
                product.price *
                item.quantity;

        }

    });



    let deliveryFee = 0;

    if (subtotal > 0 && subtotal < 1000) {

        deliveryFee = 79;

    }


    let platformFee = 29;


    let newUserDiscount = 0;


    if (
        loggedInUser &&
        loggedInUser.isNewUser &&
        subtotal > 0
    ) {

        newUserDiscount =
            Math.round(subtotal * 0.10);

    }


    let specialDiscount = 0;


    if (subtotal >= 2400) {

        specialDiscount = 150;

    }


    const total =
        subtotal +
        deliveryFee +
        platformFee -
        newUserDiscount -
        specialDiscount;


    document.getElementById(
        "subtotal"
    ).textContent =
        `₹${subtotal.toLocaleString("en-IN")}`;


    document.getElementById(
        "deliveryFee"
    ).textContent =
        deliveryFee === 0
            ? "FREE"
            : `₹${deliveryFee}`;


    document.getElementById(
        "platformFee"
    ).textContent =
        `₹${platformFee}`;


    document.getElementById(
        "newUserDiscount"
    ).textContent =
        `-₹${newUserDiscount.toLocaleString("en-IN")}`;


    document.getElementById(
        "specialDiscount"
    ).textContent =
        `-₹${specialDiscount}`;


    document.getElementById(
        "totalBill"
    ).textContent =
        `₹${Math.max(0, total).toLocaleString("en-IN")}`;

}


function getFilteredProducts() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    return products.filter(product =>

        product.name
            .toLowerCase()
            .includes(searchText)

        ||

        product.category
            .toLowerCase()
            .includes(searchText)

    );

}


searchInput.addEventListener(
    "input",
    function () {

        displayProducts(
            getFilteredProducts()
        );

    }
);

const categoryButtons =
    document.querySelectorAll(
        ".category-btn"
    );


categoryButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            const category =
                this.dataset.category;


            if (category === "all") {

                displayProducts(products);

                return;

            }


            const filtered =
                products.filter(
                    product =>
                        product.category === category
                );


            displayProducts(filtered);

        }
    );

});


const cartBtn =
    document.getElementById("cartBtn");

const cartPanel =
    document.getElementById("cartPanel");

const cartOverlay =
    document.getElementById("cartOverlay");

const closeCart =
    document.getElementById("closeCart");


function openCart() {

    cartPanel.classList.add("active");

    cartOverlay.classList.add("active");

    displayCart();

}


function closeCartPanel() {

    cartPanel.classList.remove("active");

    cartOverlay.classList.remove("active");

}


cartBtn.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartPanel
);


cartOverlay.addEventListener(
    "click",
    closeCartPanel
);


const favoriteBtn =
    document.getElementById("favoriteBtn");

const favoritePanel =
    document.getElementById("favoritePanel");

const closeFavorites =
    document.getElementById("closeFavorites");


favoriteBtn.addEventListener(
    "click",
    function () {

        displayFavorites();

        favoritePanel.classList.add("active");

    }
);


closeFavorites.addEventListener(
    "click",
    function () {

        favoritePanel.classList.remove(
            "active"
        );

    }
);


function displayFavorites() {

    const container =
        document.getElementById(
            "favoriteItems"
        );


    container.innerHTML = "";


    if (favorites.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <div>❤️</div>

                <h3>
                    No Favorites Yet
                </h3>

                <p>
                    Add products to your favorites.
                </p>

            </div>

        `;

        return;

    }


    favorites.forEach(id => {

        const product =
            products.find(
                p => p.id === id
            );


        if (!product) return;


        const item =
            document.createElement("div");


        item.className =
            "favorite-item";


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div>

                <h4>
                    ${product.name}
                </h4>

                <p>
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    class="small-cart-btn"
                    onclick="addToCart(${product.id})"
                >
                    🛒 Add to Cart
                </button>

            </div>

        `;


        container.appendChild(item);

    });

}

const menuBtn =
    document.getElementById("menuBtn");

const sideMenu =
    document.getElementById("sideMenu");

const closeMenu =
    document.getElementById("closeMenu");


menuBtn.addEventListener(
    "click",
    function () {

        sideMenu.classList.add("active");

    }
);


closeMenu.addEventListener(
    "click",
    function () {

        sideMenu.classList.remove("active");

    }
);

document
    .getElementById("logoutBtn")
    .addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "loggedInUser"
            );

            window.location.href =
                "index.html";

        }
    );

displayProducts(products);

updateCartCount();

updateFavoriteCount();

displayCart();