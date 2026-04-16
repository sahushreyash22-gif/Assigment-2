let allProducts = [];
let filteredProducts = [];
let cartCount = 0;

// ================= FETCH DATA =================
async function fetchProducts() {
    try {
        showLoader(true);

        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error("API Failed");

        const data = await res.json();

        allProducts = data;
        filteredProducts = data;

        renderProducts(data);
        loadCategories(data);

        showLoader(false);

    } catch (error) {
        showLoader(false);
        document.getElementById("error").innerText = "Failed to load products!";
    }
}


// ================= RENDER PRODUCTS =================
function renderProducts(products) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    products.forEach(p => {
        const card = `
        <div class="col-md-4 col-lg-3 mb-4">
            <div class="card h-100 shadow">
                <img src="${p.image}" class="card-img-top p-3" style="height:200px; object-fit:contain;">
                
                <div class="card-body">
                    <h6>${p.title}</h6>
                    <p class="text-success">₹ ${p.price}</p>
                    <small>${p.category}</small>

                    <button class="btn btn-sm btn-primary mt-2" onclick="showDetails(${p.id})">View</button>
                    <button class="btn btn-sm btn-success mt-2" onclick="addToCart()">Add to Cart</button>
                </div>
            </div>
        </div>
        `;
        container.innerHTML += card;
    });
}


// ================= CATEGORY =================
function loadCategories(products) {
    const select = document.getElementById("categoryFilter");

    const categories = [...new Set(products.map(p => p.category))];

    categories.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
    });
}


// ================= FILTER =================
function applyFilters() {
    let category = document.getElementById("categoryFilter").value;
    let search = document.getElementById("searchInput").value.toLowerCase();
    let sort = document.getElementById("sortOption").value;

    let result = [...allProducts];

    // Category
    if (category !== "all") {
        result = result.filter(p => p.category === category);
    }

    // Search
    result = result.filter(p => p.title.toLowerCase().includes(search));

    // Sorting
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);

    renderProducts(result);
}


// ================= SEARCH REAL TIME =================
document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("categoryFilter").addEventListener("change", applyFilters);
document.getElementById("sortOption").addEventListener("change", applyFilters);


// ================= MODAL =================
function showDetails(id) {
    const product = allProducts.find(p => p.id === id);

    document.getElementById("modalTitle").innerText = product.title;
    document.getElementById("modalImg").src = product.image;
    document.getElementById("modalDesc").innerText = product.description;
    document.getElementById("modalPrice").innerText = product.price;
    document.getElementById("modalRating").innerText = product.rating.rate;

    new bootstrap.Modal(document.getElementById("productModal")).show();
}


// ================= CART =================
function addToCart() {
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;
}


// ================= LOADER =================
function showLoader(show) {
    document.getElementById("loader").style.display = show ? "block" : "none";
}


// ================= INIT =================
fetchProducts();