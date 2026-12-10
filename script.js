// قاعدة بيانات المنتجات بتصاميم وصور عالمية عالية الجودة
const products = [
    {
        id: 1,
        name: 'جاكيت جلد فاخر بتصميم عصري',
        category: 'men',
        price: 1450,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=700&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'معطف شتوي نسائي طويل راقي',
        category: 'women',
        price: 1950,
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=700&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'هودي أورورا المميز بمقاس واسع',
        category: 'men',
        price: 850,
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=700&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'فستان سهرة نسائي بتصميم انسيابي',
        category: 'women',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=700&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'ساعة كلاسيكية بإطار معدني ذهبي',
        category: 'accessories',
        price: 750,
        image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=700&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'قميص كاجوال مخطط عصري',
        category: 'men',
        price: 550,
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=700&auto=format&fit=crop'
    }
];

const productsGrid = document.getElementById('productsGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.getElementById('closeCart');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');

let cart = [];

// عرض المنتجات في الواجهة مع تأثير ظهور سلس
function displayProducts(productsToDisplay) {
    productsGrid.innerHTML = '';
    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; font-size: 18px; padding: 40px;">عذراً، لم يتم العثور على منتجات مطابقة لبحثك.</p>`;
        return;
    }
    
    productsToDisplay.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.setAttribute('data-aos', 'fade-up');
        productCard.setAttribute('data-aos-delay', (index * 100).toString());
        
        productCard.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">${product.price} جنيه</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">أضف إلى الحقيبة</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// عرض المنتجات عند التحميل
displayProducts(products);

// نظام الفلترة التفاعلي
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        if (filter === 'all') {
            displayProducts(products);
        } else {
            const filtered = products.filter(p => p.category === filter);
            displayProducts(filtered);
        }
    });
});

// نظام البحث الحي الفوري (Live Search)
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    const searchedProducts = products.filter(p => p.name.toLowerCase().includes(term));
    displayProducts(searchedProducts);
});

// فتح وإغلاق العربة الجانبية
cartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('open');
});

closeCart.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
});

// إضافة منتج للسلة مع تحديث العداد
window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
    cartDrawer.classList.add('open');
};

// تحديث محتويات حقيبة التسوق والحسابات
function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart" style="text-align: center; color: #888; margin-top: 40px;">عربة التسوق فارغة حالياً</p>`;
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;

            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.price} جنيه × ${item.quantity}</p>
                </div>
                <i class="fa-solid fa-trash-can remove-item" onclick="removeFromCart(${index})" title="حذف المنتج"></i>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    cartCount.textContent = count;
    cartTotal.textContent = `${total} جنيه`;
}

// حذف منتج من العربة
window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
};
