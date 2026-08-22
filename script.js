// ================= CART =================

let cartCount = 0;

const cartNumber = document.querySelector(".cart-icon span");
const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartNumber.textContent = cartCount;

        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Added to Cart
        `;

        button.style.background = "#171717";
        button.style.color = "white";

        setTimeout(() => {

            button.innerHTML = `
                <i class="fa-solid fa-cart-plus"></i>
                Add to Cart
            `;

            button.style.background = "transparent";
            button.style.color = "#171717";

        }, 1500);

    });

});


// ================= WISHLIST =================

const wishlistButtons = document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

    });

});


// ================= MOBILE MENU =================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("show-menu");

});


// ================= SEARCH =================

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", (e) => {

    const searchValue = e.target.value.toLowerCase();

    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        const productName =
            product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


// ================= NEWSLETTER =================

const newsletterForm = document.querySelector(".newsletter form");

newsletterForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = newsletterForm.querySelector("input").value;

    if (email === "") {

        alert("Please enter your email!");

        return;
    }

    alert("Thank you for subscribing! 🎉");

    newsletterForm.reset();

});