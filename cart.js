const products = {
  "pumpkin-dangles": { name: "Pumpkin Dangles", price: 8 },
  "pumpkin-studs": { name: "Pumpkin Studs", price: 6 },
  "acorn-studs": { name: "Acorn Studs", price: 6 },
};

const savedCart = localStorage.getItem("sweetPeachCart");

const cart = savedCart ? JSON.parse(savedCart) : [];

const quantities = {};

cart.forEach(function (productId) {
  quantities[productId] = (quantities[productId] || 0) + 1;
});

const cartItemsElement = document.querySelector("#cart-items");

if (cart.length === 0) {
  cartItemsElement.textContent = "Your cart is empty.";
}

let subtotal = 0;

// Show one row per product, with its quantity and combined price.
Object.keys(quantities).forEach(function (productId) {
  const product = products[productId];
  const quantity = quantities[productId];
  const lineTotal = product.price * quantity;
  subtotal += lineTotal;

  const itemElement = document.createElement("div");
  itemElement.classList.add("cart-item");

  const itemText = document.createElement("span");
  itemText.classList.add("cart-item-text");
  itemText.textContent = `${product.name} (Qty: ${quantity}): $${lineTotal.toFixed(2)}`;

  const controls = document.createElement("div");
  controls.classList.add("cart-controls");

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.textContent = "Add one";
  addButton.setAttribute("aria-label", `Add one pair of ${product.name}`);

  addButton.addEventListener("click", function () {
    // Adding another copy of the ID increases this product's quantity.
    cart.push(productId);
    localStorage.setItem("sweetPeachCart", JSON.stringify(cart));
    window.location.reload();
  });

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Remove one";
  removeButton.setAttribute("aria-label", `Remove one pair of ${product.name}`);

  removeButton.addEventListener("click", function () {
    // Remove one matching entry so other pairs stay in the cart.
    const itemIndex = cart.indexOf(productId);
    cart.splice(itemIndex, 1);
    localStorage.setItem("sweetPeachCart", JSON.stringify(cart));
    window.location.reload();
  });

  controls.appendChild(addButton);
  controls.appendChild(removeButton);
  itemElement.appendChild(itemText);
  itemElement.appendChild(controls);
  cartItemsElement.appendChild(itemElement);
});

const subtotalElement = document.createElement("p");
subtotalElement.classList.add("cart-subtotal");
subtotalElement.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
cartItemsElement.appendChild(subtotalElement);
