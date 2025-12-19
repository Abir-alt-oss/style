// Select total price element
const totalPrice = document.getElementById("total_price");

// Function to calculate and update total price
function updateTotalPrice() {
  let total = 0;

  // Select all product cards
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const unitPrice = parseInt(card.querySelector(".unit-price").innerText);
    const quantity = parseInt(card.querySelector(".quantity").innerText);

    total += unitPrice * quantity;
  });

  totalPrice.innerText = total;
}

// PLUS button: increase quantity
document.querySelectorAll(".fa-plus-circle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = btn.nextElementSibling;
    quantity.innerText = parseInt(quantity.innerText) + 1;
    updateTotalPrice();
  });
});

// MINUS button: decrease quantity (not below 0)
document.querySelectorAll(".fa-minus-circle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = btn.previousElementSibling;

    if (parseInt(quantity.innerText) > 0) {
      quantity.innerText = parseInt(quantity.innerText) - 1;
      updateTotalPrice();
    }
  });
});

// DELETE button: remove item from cart
document.querySelectorAll(".fa-trash-alt").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card-body");
    card.remove();
    updateTotalPrice();
  });
});

// LIKE button: toggle heart color
document.querySelectorAll(".fa-heart").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger");
  });
});
