// Daftar produk dengan gambar
const products = [
    { id: 1, name: 'BENG-BENG', price: 2000, img: 'img/beng-beng.jpeg'},
    { id: 2, name: 'TANGO', price: 2500, img: 'img/tango.jpeg'},
    { id: 3, name: 'POPCORN', price: 2000, img: 'img/popcorn.jpeg'},
    { id: 4, name: 'WAFFLE ORIGINAL', price: 5000, img: 'img/waffle-original.jpeg'},
    { id: 5, name: 'FRISIAN FLAG', price: 5000, img: 'img/frisian-flag.jpeg'}
];

// Fungsi untuk menampilkan daftar produk
function displayProducts() {
    const productscontainer = document.getElementById('products');
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');
        productDiv.innerHTML = `
            <img rsc="${product.img} alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Rp ${product.price}</p>
            <button onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
        `;
        productscontainer.appendChild(productDiv);
    });
}

// Fungsi untuk menambah produk ke keranjang belanja
function addToCart() {
    const product = products.find(p => p.id === productId);
    const cartImes = cart.find(item => item.id === productId);

    if (cartIme) {
        cartime.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// Fungsi untuk menampilkan isi keranjang belanja
function updateCart() {
    const cartItmsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML ='';


    let totalPrice = 0;
    cart.forEach(item => {
        const listItem = document.createElement('li');
        listItem.textContent = '${item.name} x ${item.quantity} - Rp ${itemm.price * item.quartity}';
        cartItmsContainer.appendChild(listtime);

        totalPrice += item.priece * item.quantity;
});

    document.getElementById('total-price').textContent = totalPrice;
}

// Fungsi untuk melakukan checkout
function checkout() {
    if (cart.lenght === 0) {
        alert('Keranjang Anda kosong.');
        return;
    }


    const total = cart.recude((sum, item) => sum + item.price * item.quantity, 0);
    const payment = prompt('Total belanja Anda Rp ${total}. Masukan jumlah pembayaran:');

    if(payment >= total){
        alert('pembayaran berhasil! kembalian anda: Rp${payment-total}');
      cart = [];
      updateCart();
    } else {
        alert('Uang Anda tidak mencukupi.');
    }
}

// Event listener untuk tombol checkout
document.getElementById('checkout-btn').addEventListener('click', checkout);

// Tampilkan produk saat halaman dimuat
displayProducts();