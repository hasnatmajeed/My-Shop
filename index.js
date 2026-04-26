document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: "iPad", price: 199.99 },
        { id: 2, name: "Smartphone", price: 190.99 },
        { id: 3, name: "Smartwatch", price: 49.99 },
        { id: 4, name: "Laptop", price: 999.99 },
        { id: 5, name: "Keyboard", price: 59.99 },
        { id: 6, name: "USB", price: 20.99 },
        { id: 7, name: "DSLR Camera", price: 599.99 },
        { id: 8, name: "Headphones", price: 89.99 },
        { id: 9, name: "Gaming Mouse", price: 39.99 },
        { id: 10, name: "Tablet", price: 249.99 }
    ];

    let cart = [];
    const productList = document.getElementById('product-list');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const cartTable = document.getElementById('cart-table');
    const cartBody = cartTable.querySelector('tbody');
    const emptyCarts = document.getElementById('empty-carts');
    const cartTotalMsg = document.getElementById('cart-total');
    const totalPriceDisplay = document.getElementById('total-price');
    const cartCount = document.getElementById('cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');

    // ✅ Render Products
    function renderProducts(filteredProducts = products) {
        productList.innerHTML = "";

        if (filteredProducts.length === 0) {
            productList.innerHTML = `<p style="text-align:center; color:#aaa;">❌ No products found</p>`;
            return;
        }

        filteredProducts.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('product-card');
            productDiv.innerHTML = `
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button data-id="${product.id}">Add to Cart</button>
            `;
            productList.appendChild(productDiv);
        });
    }
    renderProducts();

    // ✅ Add to Cart
    productList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const id = parseInt(e.target.getAttribute('data-id'));
            const product = products.find(p => p.id === id);
            addToCart(product);
        }
    });

    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        renderCart();
    }

    // ✅ Render Cart
    function renderCart() {
        cartBody.innerHTML = "";
        let totalPrice = 0;

        if (cart.length > 0) {
            // 🟢 Show cart items, hide empty message
            emptyCarts.classList.add('hidden');
            cartTable.classList.remove('hidden');
            cartTotalMsg.classList.remove('hidden');

            cart.forEach((item, index) => {
                totalPrice += item.price * item.qty;
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${item.name}</td>
                    <td>${item.qty}</td>
                    <td>$${(item.price * item.qty).toFixed(2)}</td>
                    <td><button class="remove-btn" data-index="${index}">❌</button></td>
                `;
                cartBody.appendChild(row);
            });

            totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
        } else {
            // 🔴 Show empty message only when cart is empty
            emptyCarts.classList.remove('hidden');
            cartTable.classList.add('hidden');
            cartTotalMsg.classList.add('hidden');
            totalPriceDisplay.textContent = "$0.00";
        }

        cartCount.textContent = cart.length;
    }

    // ✅ Remove Item
    cartBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            cart.splice(index, 1);
            renderCart();
        }
    });

    // ✅ Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        alert("Checkout Successful ✅");
        cart = [];
        renderCart();
    });

    // ✅ Search Feature
    function searchProducts() {
        const searchText = searchInput.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(searchText));
        renderProducts(filtered);
    }

    // Button click
    searchBtn.addEventListener('click', searchProducts);

    // Typing live search
    searchInput.addEventListener('input', searchProducts);
});
