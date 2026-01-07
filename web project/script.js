let count = 0;

function addToCart() {
  count++;
  document.getElementById('cart-count').textContent = count;
  alert("به سبد خرید اضافه شد!");
}
