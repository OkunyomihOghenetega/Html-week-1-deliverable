function formatPrice(amount){
    return amount.toLocaleString();
}

let checkoutItems = document.getElementById("checkoutItems");

let checkoutTotal = document.getElementById("checkoutTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];


let total = 0;


cart.forEach(function(item){

    let product = document.createElement("p");

    product.textContent =
    `${item.name} x${item.quantity} - ₦${formatPrice(item.price * item.quantity)}`;

    checkoutItems.appendChild(product);


    total += item.price * item.quantity;

});

checkoutTotal.textContent = formatPrice(total);



let checkoutForm = document.getElementById("checkoutForm");


checkoutForm.addEventListener("submit",function(event){

    event.preventDefault();


    localStorage.removeItem("cart");


    window.location.href = "confirmation.html";

});