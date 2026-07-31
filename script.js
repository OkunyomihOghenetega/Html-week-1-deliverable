let cart = JSON.parse(localStorage.getItem("cart")) || [];

let products = [
    {
    id:1,
    name:"Covenant Ring",
    category:"Rings",
    price:20000,
    image:"images/Ring image.webp",
    description:"A symbol of eternal commitment and divine covenant."
    },

    {
    id:2,
    name:"Grace Band",
    category:"Rings",
    price:25000,
    image:"images/Ring image.webp",
    description:"A refined expression of elegance and faith."
    },

    {
    id:3,
    name:"Faith Cross Pendant",
    category:"Necklaces",
    price:35000,
    image:"images/Necklace image.webp",
    description:"A representation of belief, strength, and salvation."
    },

    {
    id:4,
    name:"Light of Glory Necklace",
    category:"Necklaces",
    price:45000,
    image:"images/Necklace image.webp",
    description:"A symbol of divine beauty and inspiration."
    },

    {
    id:5,
    name:"Promise Bracelet",
    category:"Bracelets",
    price:15000,
    image:"images/Bracelet image.jpg",
    description:"A reminder of faith and God's promises."
    },

    {
    id:6,
    name:"Eternal Love Bangle",
    category:"Bracelets",
    price:30000,
    image:"images/Bracelet image.jpg",
    description:"A symbol of everlasting love and devotion."
    }

];

let productContainer = document.getElementById("productContainer");
let cartItems = document.getElementById("cartItems");
let totalDisplay = document.getElementById("total");
let cartCount = document.getElementById("cartCount");
let checkoutButton = document.getElementById("checkoutButton");

function formatPrice(amount){
    return amount.toLocaleString();
}

products.forEach(function(product){
    let card = document.createElement("div");
    card.classList.add("product-card");

    let image = document.createElement("img");
    image.src = product.image;

    let name = document.createElement("h3");
    name.textContent = product.name;

    let price = document.createElement("h4");
    price.textContent = `₦${formatPrice(product.price)}`;

    let description = document.createElement("p");
    description.textContent = product.description;

    let quantity = document.createElement("span");
    quantity.classList.add("quantity-number");
    quantity.textContent = 1;

    let minus = document.createElement("button");
    minus.textContent = "-";

    minus.addEventListener("click",function () {
        if (quantity.textContent > 1) {
           quantity.textContent--;   
        }
    })

    let plus = document.createElement("button");
    plus.textContent = "+";

    plus.addEventListener("click", function () {
        quantity.textContent ++;
    })

    let quantityBox = document.createElement("div");

    quantityBox.classList.add("quantity");

    let addButton = document.createElement("button");
    addButton.textContent = "Add to Cart";
    addButton.classList.add("add-btn");

    addButton.addEventListener("click",function () {

        let existingProduct = cart.find(function(item){
            return item.id === product.id;
        });

        if(existingProduct){
            existingProduct.quantity += Number(quantity.textContent);
        }else{
            cart.push({
                ...product,
                quantity:Number(quantity.textContent)
            });
        }
        updateCart();

        quantity.textContent = 1;
    });

    quantityBox.appendChild(minus);
    quantityBox.appendChild(quantity);
    quantityBox.appendChild(plus);

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(description);
    card.appendChild(quantityBox);
    card.appendChild(addButton);

    productContainer.appendChild(card);
});


function displayCart(){
    cartItems.innerHTML = "";
    
    if(cart.length === 0){

        let emptyMessage = document.createElement("p");

        emptyMessage.textContent = "Your cart is empty";

        emptyMessage.classList.add("empty-cart");

        cartItems.appendChild(emptyMessage);

        totalDisplay.textContent = 0;

        return;
    }

    let total = 0;

    cart.forEach(function(item){

        let cartProduct = document.createElement("div");
        
        cartProduct.classList.add("cart-item");

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove";
        deleteButton.classList.add("remove-btn");


        deleteButton.addEventListener("click",function(){
            cart = cart.filter(function(product){
                return product.id !== item.id;
            });
            updateCart();
        });

        let cartText = document.createElement("p");

        cartText.textContent = 
        `${item.name} x${item.quantity} - ₦${formatPrice(item.price * item.quantity)}`;

        let cartQuantity = document.createElement("div");
        cartQuantity.classList.add("quantity");

        let cartMinus = document.createElement("button");
        cartMinus.textContent = "-";

        let cartNumber = document.createElement("span");
        cartNumber.textContent = item.quantity;
        cartNumber.classList.add("quantity-number");

        let cartPlus = document.createElement("button");
        cartPlus.textContent = "+";

        cartPlus.addEventListener("click",function(){
            item.quantity++;
           updateCart();
        });

        cartMinus.addEventListener("click",function(){

            if(item.quantity > 1){
                item.quantity--;
            }
            updateCart();
        });


        cartProduct.appendChild(cartText);
        cartProduct.appendChild(deleteButton);
        cartItems.appendChild(cartProduct);

        cartQuantity.appendChild(cartMinus);
        cartQuantity.appendChild(cartNumber);
        cartQuantity.appendChild(cartPlus);

        cartProduct.appendChild(cartQuantity);

        total += item.price * item.quantity;
    });

    totalDisplay.textContent = formatPrice(total);
}

function updateCartCount(){
    let productCount = cart.length;
    cartCount.textContent = productCount;

}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart(){
    displayCart();
    updateCartCount();
    saveCart();
}

checkoutButton.addEventListener("click",function(){
    
    if(cart.length === 0){
        let message = document.createElement("p");

        message.textContent = "🛒 Your cart is empty";

        message.classList.add("empty-cart");

        cartItems.appendChild(message);

    }else{

        window.location.href = "checkout.html";

    }

});

displayCart();
updateCartCount();