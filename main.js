
const products = [
    {
        name: "Mars rug",
        price: 100,
        stock: 2,
        image: "./74122d6986cd45f0d51b074676d066807d20b935.png",
        emoji: "🖱️"
    },
    {
        name: "Keyboard sticker",
        price: 49,
        stock: 11,
        image: "./stiker.png",
        emoji: "⌨️"
    },
    {
        name: "Smart watch",
        price: 899,
        stock: 4,
        image: "./watch.png",
        emoji: "⌚"
    },
    {
        name: "Wireless keyboard",
        price: 350,
        stock: 0,
        image: "./kлавиатура .png",
        emoji: "⌨️"
    },
    {
        name: "Mouse",
        price: 359,
        stock: 24,
        image: "./mouse.png",
        emoji: "🖱️"
    },
    {
        name: "AirPods",
        price: 499,
        stock: 11,
        image: "./airpods.png",
        emoji: "🎧"
    },
    {
        name: "Powerbank",
        price: 899,
        stock: 5,
        image: "./powerbank.png",
        emoji: "🔋"
    },
    {
        name: "USB flash drive",
        price: 299,
        stock: 21,
        image: "./USB flash drive.png",
        emoji: "💾"
    },
    {
        name: "Smartphone",
        price: 3699,
        stock: 2,
        image: "./Smartphone.png",
        emoji: "📱"
    },
    {
        name: "Playstation 5",
        price: 7449,
        stock: 1,
        image: "./Playstation 5.png",
        emoji: "🎮"
    },
    {
        name: "Yandex Station",
        price: 1999,
        stock: 4,
        image: "./Yandex Station.png",
        emoji: "🔊"
    },
    {
        name: "Planshet Samsung",
        price: 4999,
        stock: 24,
        image: "./Planshet Samsung.png",
        emoji: "📲"
    }
];

let balance = 10000;
let history = [];

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function showProducts(items) {
    productsContainer.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
        items.length === 0 ? "block" : "none";

    items.forEach((product) => {
        const index = products.indexOf(product);

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >
            </div>

            <h3>${product.name}</h3>

            <p class="price">
                <span>🪙</span> ${product.price} Coins
            </p>

            <p class="stock">
                ${product.stock} dona mavjud
            </p>

            <button class="buy-btn" data-index="${index}">
                Sotib olish
            </button>
        `;

        const img = card.querySelector("img");

        img.onerror = function () {
            const placeholder = document.createElement("span");
            placeholder.className = "placeholder";
            placeholder.textContent = product.emoji;
            this.replaceWith(placeholder);
        };

        productsContainer.appendChild(card);
    });
}

// Search
function searchProducts() {
    const value = searchInput.value.toLowerCase().trim();

    const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(value)
    );

    showProducts(filtered);
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);

// Buy product
productsContainer.addEventListener("click", function(event) {
    if (!event.target.classList.contains("buy-btn")) return;

    const index = Number(event.target.dataset.index);
    const product = products[index];

    if (product.stock <= 0) {
        alert("Mahsulot qolmagan!");
        return;
    }

    if (balance < product.price) {
        alert("Coins yetarli emas!");
        return;
    }

    balance -= product.price;
    product.stock--;

    history.push(product.name);

    alert(
        product.name + " sotib olindi!\n" +
        "Qolgan balans: " + balance + " Coins"
    );

    searchProducts();
});

// Purchase history
const historyBtn = document.getElementById("historyBtn");
const historyModal = document.getElementById("historyModal");
const historyList = document.getElementById("historyList");

historyBtn.addEventListener("click", function() {
    historyModal.style.display = "flex";

    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML = "<p>Hozircha xaridlar yo'q</p>";
        return;
    }

    history.forEach((item, index) => {
        historyList.innerHTML += `
            <div class="history-item">
                ${index + 1}. ${item}
            </div>
        `;
    });
});

// Close modal
document.getElementById("closeModal").addEventListener("click", function() {
    historyModal.style.display = "none";
});

historyModal.addEventListener("click", function(event) {
    if (event.target === historyModal) {
        historyModal.style.display = "none";
    }
});

// Initial render
showProducts(products);
