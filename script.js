/* =========================================================================
   MINI PRODUCT STORE — STARTER FILE (this is the one YOU work in)
   -------------------------------------------------------------------------
   The data and the empty function "skeletons" are given to you.
   Your job is to fill in each TODO so the store works.

   RULES:
   - Do NOT hardcode products in the HTML. Use the `products` array below.
   - Do NOT write addApple() / addBanana(). Write ONE function that
     works for ANY product.
   - Keep your code readable. Add short comments explaining your logic.

   TIP: Open the browser Console (F12) to see your errors while you work.
   ========================================================================= */


/* -------------------------------------------------------------------------
   1) DATA  (this part is done for you)
      An ARRAY of OBJECTS. Each object is one product.
   ------------------------------------------------------------------------- */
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

// The cart changes over time, so total uses `let`.
const cart = [];
let total = 0;


/* -------------------------------------------------------------------------
   2) Get the empty containers from the page (done for you).
   ------------------------------------------------------------------------- */
const productListEl = document.getElementById("product-list");
const cartEl        = document.getElementById("cart");
const totalEl       = document.getElementById("total");
const purchaseBtn   = document.getElementById("purchase-btn");


/* -------------------------------------------------------------------------
   FUNCTION #1 — createCard(product)
   Build and return ONE product card element for the given product.
   ------------------------------------------------------------------------- */
function createCard(product) {
  const card = document.createElement("div");
  card.className = "card";

  // Template literal builds the card's inner HTML from the product data.
  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>₱${product.price}</p>
    <button>Add to cart</button>
  `;

  // Find the button inside this card and wire up the click event.
  const addBtn = card.querySelector("button");
  addBtn.addEventListener("click", () => addToCart(product));

  return card;
}


/* -------------------------------------------------------------------------
   FUNCTION #2 — renderProducts()
   Draw every product on the page using a `for` loop.
   ------------------------------------------------------------------------- */
function renderProducts() {
  productListEl.innerHTML = ""; // clear first

  // `for` loop: build and append one card per product.
  for (let i = 0; i < products.length; i++) {
    const card = createCard(products[i]);
    productListEl.appendChild(card);
  }
}


/* -------------------------------------------------------------------------
   FUNCTION #3 — addToCart(product)
   Add the product to the cart array, then refresh the cart display.
   ------------------------------------------------------------------------- */
function addToCart(product) {
  cart.push(product);
  renderCart();
}


/* -------------------------------------------------------------------------
   FUNCTION #3b — removeFromCart(index)
   Remove one item from the cart by its position, then refresh the display.
   ------------------------------------------------------------------------- */
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}


/* -------------------------------------------------------------------------
   FUNCTION #4 — renderCart()
   Draw the cart items and the total.
   ------------------------------------------------------------------------- */
function renderCart() {
  cartEl.innerHTML = "";
  total = 0;

  // If the cart is empty, show a message, reset the total, and stop here.
  if (cart.length === 0) {
    cartEl.innerHTML = "<li>Your cart is empty.</li>";
    totalEl.textContent = `Total: ₱0`;
    return;
  }

  // Loop the cart with forEach: list each item and add up the total.
  cart.forEach((item, index) => {
    const li = document.createElement("li");

    const itemText = document.createElement("span");
    itemText.textContent = `${item.name} — ₱${item.price}`;

    // The remove button lets the user take this exact item back out.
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


/* -------------------------------------------------------------------------
   FUNCTION #5 — handlePurchase()
   Runs when the "Purchase" button is clicked.
   ------------------------------------------------------------------------- */
function handlePurchase() {
  if (cart.length === 0) {
    alert("No item detected. please choose an item to buy");
    return;
  }

  alert("Buying successful. Thank you for purchasing!");

  // Empty the cart after a successful purchase.
  cart.length = 0;
  renderCart();
}

purchaseBtn.addEventListener("click", handlePurchase);


/* -------------------------------------------------------------------------
   START THE APP (done for you) — runs your functions when the page loads.
   ------------------------------------------------------------------------- */
renderProducts();
renderCart();
