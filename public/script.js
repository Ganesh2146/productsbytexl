const productList = document.getElementById('products');
const addForm = document.getElementById('addForm');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');

// Load all products
async function loadProducts() {
  const response = await fetch('/products');
  const products = await response.json();
  productList.innerHTML = '';
  products.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.name} - ₹${p.price}`;
    productList.appendChild(li);
  });
}

// Add new product
addForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newProduct = {
    name: nameInput.value,
    price: parseFloat(priceInput.value)
  };

  const response = await fetch('/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newProduct)
  });

  if (response.ok) {
    nameInput.value = '';
    priceInput.value = '';
    loadProducts();
  }
});

loadProducts();
