let cart = loadCart();
const cartItemsElement = document.querySelector("#cart-items");
const cartFeedbackElement = document.querySelector("#cart-feedback");
const continueShoppingLink = document.querySelector('main a[href="shop.html"]');

function renderCart(focusProductId, focusAction) {
  // Remove the previous rows before rebuilding from the current cart.
  cartItemsElement.replaceChildren();

  const quantities = {};
  let subtotal = 0;
  let focusTarget = null;

  // Each saved ID represents one pair, so repeated IDs become quantities.
  cart.forEach(function (productId) {
    quantities[productId] = (quantities[productId] || 0) + 1;
  });

  if (cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "Your cart is empty.";
    cartItemsElement.appendChild(emptyMessage);
  }

  Object.keys(quantities).forEach(function (productId) {
    const product = products[productId];
    const quantity = quantities[productId];
    const lineTotal = product.price * quantity;
    subtotal += lineTotal;

    const itemElement = document.createElement("div");
    itemElement.classList.add("cart-item");

    const image = document.createElement("img");
    image.classList.add("cart-item-image");
    image.src = product.image;
    image.alt = product.imageAlt;

    const itemText = document.createElement("div");
    itemText.classList.add("cart-item-text");

    const name = document.createElement("h2");
    name.textContent = product.name;

    const quantityText = document.createElement("p");
    quantityText.textContent = `Quantity: ${quantity} · $${product.price.toFixed(2)} each`;

    const totalText = document.createElement("p");
    totalText.classList.add("cart-line-total");
    totalText.textContent = `Item total: $${lineTotal.toFixed(2)}`;

    itemText.appendChild(name);
    itemText.appendChild(quantityText);
    itemText.appendChild(totalText);

    const controls = document.createElement("div");
    controls.classList.add("cart-controls");

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.textContent = "Add one";
    addButton.setAttribute("aria-label", `Add one pair of ${product.name}`);

    addButton.addEventListener("click", function () {
      // Keep the current cart unchanged unless saving succeeds.
      const updatedCart = cart.slice();
      updatedCart.push(productId);

      if (!saveCart(updatedCart)) {
        cartFeedbackElement.textContent =
          "We couldn't save your cart change. Please try again. Your cart is unchanged.";
        return;
      }

      cart = updatedCart;
      renderCart(productId, "add");
      cartFeedbackElement.textContent = `${product.name} quantity increased. Items in cart: ${cart.length}.`;
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove one";
    removeButton.setAttribute(
      "aria-label",
      `Remove one pair of ${product.name}`,
    );

    removeButton.addEventListener("click", function () {
      // Remove from a copy first so a failed save does not change the cart.
      const updatedCart = cart.slice();
      const itemIndex = updatedCart.indexOf(productId);
      updatedCart.splice(itemIndex, 1);

      if (!saveCart(updatedCart)) {
        cartFeedbackElement.textContent =
          "We couldn't save your cart change. Please try again. Your cart is unchanged.";
        return;
      }

      cart = updatedCart;
      renderCart(productId, "remove");
      cartFeedbackElement.textContent = `One pair of ${product.name} removed. Items in cart: ${cart.length}.`;
    });

    // Remember the replacement for the button the customer just used.
    if (productId === focusProductId) {
      focusTarget = focusAction === "add" ? addButton : removeButton;
    }

    controls.appendChild(addButton);
    controls.appendChild(removeButton);
    itemElement.appendChild(image);
    itemElement.appendChild(itemText);
    itemElement.appendChild(controls);
    cartItemsElement.appendChild(itemElement);
  });

  const subtotalElement = document.createElement("p");
  subtotalElement.classList.add("cart-subtotal");
  subtotalElement.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
  cartItemsElement.appendChild(subtotalElement);

  // If a row disappeared, use another cart control or Continue Shopping.
  if (focusProductId !== undefined) {
    const nextFocusTarget =
      focusTarget ||
      cartItemsElement.querySelector("button") ||
      continueShoppingLink;

    nextFocusTarget.focus({ preventScroll: true });
  }
}

// Draw the saved cart when the page first opens, without moving focus.
renderCart();
