const cart = loadCart();

const cartCountElement = document.querySelector("#cart-count");
const productGridElement = document.querySelector("#product-grid");
const cartFeedbackElement = document.querySelector("#cart-feedback");

cartCountElement.textContent = cart.length;

// Build every card from the catalog instead of repeating product details in HTML.
Object.keys(products).forEach(function (productId) {
  const product = products[productId];

  const card = document.createElement("article");
  card.classList.add("product-card");

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.imageAlt;

  const heading = document.createElement("h2");
  heading.textContent = product.name;

  const price = document.createElement("p");
  price.textContent = `$${product.price.toFixed(2)}`;

  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("add-to-cart");
  button.dataset.productId = productId;
  button.textContent = "Add to Cart";
  button.setAttribute("aria-label", `Add ${product.name} to cart`);

  button.addEventListener("click", function () {
    // Each saved ID represents one pair; repeated IDs increase the quantity.
    cart.push(button.dataset.productId);
    localStorage.setItem("sweetPeachCart", JSON.stringify(cart));
    cartCountElement.textContent = cart.length;
    // Confirm the addition without moving the customer away from the shop.
    cartFeedbackElement.textContent = `${product.name} added to cart. Items in cart: ${cart.length}.`;
  });

  card.appendChild(image);
  card.appendChild(heading);
  card.appendChild(price);
  card.appendChild(button);
  productGridElement.appendChild(card);
});
