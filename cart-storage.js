function loadCart() {
  try {
    const savedCart = localStorage.getItem("sweetPeachCart");

    if (savedCart === null) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);

    // Valid JSON is not necessarily an array of product IDs.
    if (!Array.isArray(parsedCart)) {
      return [];
    }

    // Ignore old products and unexpected values before building the page.
    return parsedCart.filter(function (productId) {
      return (
        typeof productId === "string" && Object.hasOwn(products, productId)
      );
    });
  } catch (error) {
    // Keep the page usable if saved data cannot be read or parsed.
    console.warn("Could not load the saved cart.", error);
    return [];
  }
}
function saveCart(updatedCart) {
  try {
    localStorage.setItem("sweetPeachCart", JSON.stringify(updatedCart));
    return true;
  } catch (error) {
    // Let the page explain the failure without claiming the change was saved.
    console.warn("Could not save the cart.", error);
    return false;
  }
}
