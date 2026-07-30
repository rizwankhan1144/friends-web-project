const popup = document.getElementById("menuPopup");
const popupImg = document.getElementById("popupImg");
const popupName = document.getElementById("popupName");
const popupPrice = document.getElementById("popupPrice");

const addCartBtn = document.getElementById("addCartBtn");
const buyBtn = document.getElementById("buyBtn");

let selectedProduct = {};

document.querySelectorAll(".menu-item img").forEach((img)=>{

    img.addEventListener("click",function(){

        const item=this.parentElement;

        selectedProduct={
            name:item.dataset.name,
            price:item.dataset.price,
            image:this.getAttribute("src")
        };

        popupImg.src=selectedProduct.image;
        popupName.innerText=selectedProduct.name;
        popupPrice.innerText=selectedProduct.price;

        popup.style.display="flex";
    });

});

document.querySelector(".close-popup").onclick=function(){
    popup.style.display="none";
};

window.onclick=function(e){
    if(e.target===popup){
        popup.style.display="none";
    }
};

// ===========================
// CART (icon, dropdown, quantities)
// ===========================

const cartCountEl = document.getElementById("cartCount");
const addToCartIcon = document.getElementById("addToCartIcon");
const cartDropdown = document.getElementById("cartDropdown");
const cartItemsList = document.getElementById("cartItemsList");
const cartEmptyMsg = document.getElementById("cartEmptyMsg");
const cartFooter = document.getElementById("cartFooter");
const cartTotalEl = document.getElementById("cartTotal");
const cartCheckoutBtn = document.getElementById("cartCheckoutBtn");

function getCart(){
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart){
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Updates the little red number on the cart icon
function updateCartCount(){

    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    cartCountEl.textContent = totalQty;

    // little bump animation whenever the count changes
    cartCountEl.classList.remove("bump");
    void cartCountEl.offsetWidth; // restart animation
    cartCountEl.classList.add("bump");
}

// Builds the item rows inside the dropdown
function renderCartDropdown(){

    const cart = getCart();

    if(cart.length === 0){
        cartItemsList.innerHTML = "";
        cartItemsList.style.display = "none";
        cartFooter.style.display = "none";
        cartEmptyMsg.style.display = "block";
        return;
    }

    cartItemsList.style.display = "flex";
    cartFooter.style.display = "flex";
    cartEmptyMsg.style.display = "none";

    let total = 0;

    cartItemsList.innerHTML = cart.map((item, index) => {

        const lineTotal = item.price * item.qty;
        total += lineTotal;

        return `
            <div class="cart-item" data-index="${index}">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rs. ${lineTotal}</p>
                </div>
                <div class="cart-item-actions">
                    <button class="qty-btn" data-action="decrease">-</button>
                    <span class="qty-value">${item.qty}</span>
                    <button class="qty-btn" data-action="increase">+</button>
                    <button class="cart-item-remove" data-action="remove" title="Remove">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

    }).join("");

    cartTotalEl.textContent = total;
}

function refreshCart(){
    updateCartCount();
    renderCartDropdown();
}

// Open / close the dropdown when the cart icon is clicked
addToCartIcon.addEventListener("click", function(e){
    e.stopPropagation();
    cartDropdown.classList.toggle("show");
});

// Don't let clicks inside the dropdown close it via the outside-click handler
cartDropdown.addEventListener("click", function(e){
    e.stopPropagation();
});

// Close when clicking anywhere else on the page
document.addEventListener("click", function(e){
    if(!addToCartIcon.contains(e.target)){
        cartDropdown.classList.remove("show");
    }
});

// Handle +, -, and remove clicks inside the dropdown (event delegation)
cartItemsList.addEventListener("click", function(e){

    const btn = e.target.closest("button");
    if(!btn) return;

    const row = e.target.closest(".cart-item");
    const index = Number(row.dataset.index);
    const action = btn.dataset.action;

    let cart = getCart();

    if(action === "increase"){
        cart[index].qty += 1;
    }

    if(action === "decrease"){
        cart[index].qty -= 1;
        if(cart[index].qty <= 0){
            cart.splice(index, 1);
        }
    }

    if(action === "remove"){
        cart.splice(index, 1);
    }

    saveCart(cart);
    refreshCart();
});

// Buy everything currently in the cart
cartCheckoutBtn.addEventListener("click", function(){

    const cart = getCart();
    if(cart.length === 0) return;

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    cart.forEach(item => {
        orders.push({
            name: item.name,
            price: item.price,
            image: item.image,
            qty: item.qty,
            date: new Date().toLocaleString()
        });
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    saveCart([]);
    refreshCart();
    cartDropdown.classList.remove("show");

    alert("Order Placed Successfully");
});

// Add To Cart (from the menu popup)
addCartBtn.addEventListener("click",function(){

    let cart = getCart();

    // If this item is already in the cart, just bump its quantity
    const existing = cart.find(item => item.name === selectedProduct.name);

    if(existing){
        existing.qty += 1;
    } else {
        cart.push({
            name: selectedProduct.name,
            price: Number(selectedProduct.price),
            image: selectedProduct.image,
            qty: 1
        });
    }

    saveCart(cart);
    refreshCart();

    alert("Added to Cart");

    popup.style.display="none";
});

// Buy Now (straight from the popup, skips the cart)
buyBtn.addEventListener("click",function(){

    let orders=JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        ...selectedProduct,
        qty: 1,
        date:new Date().toLocaleString()
    });

    localStorage.setItem("orders",JSON.stringify(orders));

    alert("Order Placed Successfully");

    popup.style.display="none";
});

// Show the correct count and dropdown contents as soon as the page loads
refreshCart();


















const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const message = document.getElementById("message");

const userAvatar = document.getElementById("userAvatar");
const avatarLetter = document.getElementById("avatarLetter");


// Open Login
loginBtn.addEventListener("click", () => {
    loginModal.style.display = "flex";
});

// Close Login
closeLogin.addEventListener("click", () => {
    loginModal.style.display = "none";
});

// Close by clicking outside
window.addEventListener("click", (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = "none";
    }
});


// Login Validation
loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if(passwordValue.length < 8){

        message.style.color="red";
        message.textContent="Password must be at least 8 characters.";
        return;
    }

    message.style.color="green";
    message.textContent="Login Successful";

    // Save user
    localStorage.setItem("userEmail", emailValue);

    // Show avatar
    showAvatar(emailValue);

    setTimeout(()=>{

        loginModal.style.display="none";
        loginForm.reset();
        message.textContent="";

    },700);

});


// Avatar Function
function showAvatar(userEmail){

    loginBtn.style.display="none";

    userAvatar.style.display="flex";

    avatarLetter.textContent=userEmail.charAt(0).toUpperCase();

}

// Logout Function
function logout(){

    localStorage.removeItem("userEmail");

    userAvatar.style.display="none";
    loginBtn.style.display="inline-block";

}

// Click avatar to logout
userAvatar.addEventListener("click", function(){

    const confirmLogout = confirm("Log out of your account?");

    if(confirmLogout){
        logout();
    }

});


// Check if already logged in
const savedEmail=localStorage.getItem("userEmail");

if(savedEmail){

    showAvatar(savedEmail);

}













document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // Elements
    // =========================

    const menuBtn = document.getElementById("menuBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const lightMode = document.getElementById("lightMode");
    const darkMode = document.getElementById("darkMode");

    // =========================
    // Load Saved Theme
    // =========================

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-theme");
    }

    // =========================
    // Open / Close Menu
    // =========================

    menuBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        dropdownMenu.classList.toggle("show");
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (e) {

        if (
            !menuBtn.contains(e.target) &&
            !dropdownMenu.contains(e.target)
        ) {
            dropdownMenu.classList.remove("show");
        }

    });

    // =========================
    // Dark Mode
    // =========================

    darkMode.addEventListener("click", function () {

        document.body.classList.add("dark-theme");
        localStorage.setItem("theme", "dark");

    });

    // =========================
    // Light Mode
    // =========================

    lightMode.addEventListener("click", function () {

        document.body.classList.remove("dark-theme");
        localStorage.setItem("theme", "light");

    });

    // =========================
    // REVIEW FORM SUBMISSION
    // =========================

    const reviewForm = document.getElementById("reviewForm");
    const reviewMessage = document.getElementById("reviewMessage");
    const reviewText = document.getElementById("review");

    reviewForm.addEventListener("submit", function(e){

        e.preventDefault();

        const selectedStar = reviewForm.querySelector('input[name="rating"]:checked');

        if(!selectedStar){
            reviewMessage.style.color = "red";
            reviewMessage.textContent = "Please select a star rating.";
            return;
        }

        if(reviewText.value.trim().length === 0){
            reviewMessage.style.color = "red";
            reviewMessage.textContent = "Please write a short review.";
            return;
        }

        // Save the review locally (swap this for a real API call later)
        const reviews = JSON.parse(localStorage.getItem("reviews")) || [];

        reviews.push({
            rating: selectedStar.value,
            text: reviewText.value.trim(),
            date: new Date().toLocaleString()
        });

        localStorage.setItem("reviews", JSON.stringify(reviews));

        reviewMessage.style.color = "green";
        reviewMessage.textContent = "Thanks! Your review was submitted successfully.";

        reviewForm.reset();

        setTimeout(() => {
            reviewMessage.textContent = "";
        }, 3500);

    });

    // =========================
    // BANNER SLIDER (random order + fade/zoom animation)
    // =========================

    const bannerSlides = document.querySelectorAll(".banner-img");
    const dotsWrap = document.getElementById("bannerDots");

    if (bannerSlides.length > 1) {

        let currentIndex = 0;

        // Build the nav dots
        bannerSlides.forEach((_, i) => {
            const dot = document.createElement("span");
            if (i === 0) dot.classList.add("active");
            dot.addEventListener("click", () => goToSlide(i));
            dotsWrap.appendChild(dot);
        });

        const dots = dotsWrap.querySelectorAll("span");

        function goToSlide(index){
            bannerSlides[currentIndex].classList.remove("active");
            dots[currentIndex].classList.remove("active");

            currentIndex = index;

            bannerSlides[currentIndex].classList.add("active");
            dots[currentIndex].classList.add("active");
        }

        function pickRandomSlide(){
            // pick any slide that isn't the one currently showing
            let nextIndex = currentIndex;

            while (nextIndex === currentIndex) {
                nextIndex = Math.floor(Math.random() * bannerSlides.length);
            }

            goToSlide(nextIndex);
        }

        setInterval(pickRandomSlide, 4000);
    }

});