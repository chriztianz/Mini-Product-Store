const products = [
  { name: "Brown Sugar",  price: 18 },
  { name: "Sea Salt", price: 15 },
  { name: "Banana ketchup", price: 25 },
  { name: "Wheat Flour",  price: 50 },
  { name: "Condensed Cream",  price: 65 },
  { name: "Vinegar",  price: 30 },
  { name: "Soy Sauce",  price: 15 },
  { name: "Black Pepper",  price: 10 },
  { name: "Plastic cups",  price: 45 },
  { name: "Energy Drinks",  price: 30 },
];

const cart = [];
let total = 0;


const productListEl = document.getElementById("product-list");
const cartEl        = document.getElementById("cart");
const totalEl       = document.getElementById("total");
const purchaseBtn   = document.getElementById("purchase-btn");


function createCard(product) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>₱${product.price}</p>
    <button>Add to cart</button>
  `;

 
  const addBtn = card.querySelector("button");
  addBtn.addEventListener("click", () => addToCart(product));

  return card;
}


  productListEl.innerHTML = ""; 

  for (let i = 0; i < products.length; i++) {
    const card = createCard(products[i]);
    productListEl.appendChild(card);
  }



function addToCart(product) {
  cart.push(product);
  renderCart();
}


function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}


function renderCart() {
  cartEl.innerHTML = "";
  total = 0;

  if (cart.length === 0) {
    cartEl.innerHTML = "<li>Your cart is empty.</li>";
    totalEl.textContent = `Total: ₱0`;
    return;
  }

  cart.forEach((item, index) => {
    const li = document.createElement("li");

    const itemText = document.createElement("span");
    itemText.textContent = `${item.name} — ₱${item.price}`;

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => removeFromCart(index));

    li.appendChild(itemText);
    li.appendChild(removeBtn);
    cartEl.appendChild(li);

    total += item.price;
  });

  totalEl.textContent = `Total: ₱${total}`;
}


function handlePurchase() {
  if (cart.length === 0) {
    alert("No item detected. please choose an item to buy");
    return;
  }

  alert("Buying successful. Thank you for purchasing!");


  cart.length = 0;
  renderCart();
}

purchaseBtn.addEventListener("click", handlePurchase);


renderProducts();
renderCart();
