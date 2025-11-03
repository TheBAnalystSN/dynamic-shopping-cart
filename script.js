// Select HTML elements
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

// Function to update total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item from cart
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

// Function to add a new product to the cart
function addProduct() {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  // Check for invalid input
  if (name === '' || isNaN(price) || price <= 0) {
    alert('Please enter a valid product name and price.');
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.classList.add('cart-item');
  li.dataset.price = price;

  // Add product details
  li.innerHTML = `
    <span>${name} - $${price.toFixed(2)}</span>
    <button class="remove-btn">Remove</button>
  `;

  // Add event listener to remove button
  li.querySelector('.remove-btn').addEventListener('click', removeItem);

  // Append to cart
  cart.appendChild(li);

  // Update total
  updateTotalPrice(price);

  // Clear inputs
  productNameInput.value = '';
  productPriceInput.value = '';
}

// Event listener for adding products
addProductButton.addEventListener('click', addProduct);
