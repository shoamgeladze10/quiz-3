const cartBtn = document.querySelector(".hd_right img");
const cartModal = document.querySelector(".cart_modal");

cartBtn.addEventListener("click", () => {
    cartModal.classList.toggle("active");
});

const minusBtn = document.querySelector(".count .minus");
const plusBtn = document.querySelector(".count .plus");
const countText = document.querySelector(".count h4");

let counter = 0; 

plusBtn.addEventListener("click", () => {
    counter++; 
    countText.innerText = counter; 
});

minusBtn.addEventListener("click", () => {
    if (counter > 0) { 
        counter--; 
        countText.innerText = counter; 
    }
});

const addToCartBtn = document.querySelector(".btn_addcart");
const cartContent = document.querySelector(".cart_content");

addToCartBtn.addEventListener("click", () => {
    if (counter === 0) {
        alert("აირჩიეთ რაოდენობა");
        return; 
    }

    const totalPrice = 125 * counter;

    cartContent.innerHTML = `
        <div class="cart_inside_wrapper">
            <div class="cart_prod_row">
                <img src="./assets/sneaker.jpg" class="cart_prod_img" alt="product">
                <div class="cart_prod_details">
                    <p class="prod_title">Fall Limited Edition Sneakers</p>
                    <p class="prod_price_calc">$125.00 x ${counter} <span>$${totalPrice}.00</span></p>
                </div>
                <img src="./assets/trash.png" class="cart_delete_btn" alt="delete">
            </div>
            <button class="cart_checkout_btn">Checkout</button>
        </div>
    `;

    const deleteBtn = cartContent.querySelector(".cart_delete_btn");
    
    deleteBtn.addEventListener("click", () => {
        cartContent.innerHTML = `<p>your cart is empty.</p>`;
    });
});
const burgerBtn = document.querySelector(".burger_menu");
const mobileMenu = document.querySelector(".sidebar_menu"); 
const closeBtn = document.querySelector(".close");
const menuOverlay = document.querySelector(".menu_overlay");

burgerBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    menuOverlay.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
});

menuOverlay.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
});