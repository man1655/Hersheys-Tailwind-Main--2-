
function spark(event) {
    const i = document.createElement('i');
    i.style.left = `${event.pageX}px`;
    i.style.top = `${event.pageY}px`;
    i.style.scale = `${Math.random() * 2 + 1}`;
    i.style.setProperty('--x', getRandomTransitionValue());
    i.style.setProperty('--y', getRandomTransitionValue());
    document.body.appendChild(i);

    const colorInterval = setInterval(() => {
        i.style.background = getRandomColor();
    }, 500);


    setTimeout(() => {
        clearInterval(colorInterval);
        document.body.removeChild(i);
    }, 3000);
}

function getRandomTransitionValue() {
    return `${Math.random() * 400 - 200}px`;
}

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

document.addEventListener('mousemove', spark);


window.addEventListener('load', function () {

    setTimeout(function () {

        document.querySelector('.loading-page').style.display = 'none';


        document.querySelector('.main-1').style.display = 'block';
    }, 3000);
});

document.addEventListener('DOMContentLoaded', function () {
    // Image sources for flavor and packaging
    const flavorImages = {
        "Milk Chocolate": "Images/WhiteFlavour.jpeg",
        "Dark Chocolate": "Images/DarkChocalte.jpeg",
        "orange Chocaltege": "Images/Orange_Chocalte.jpeg",
        "white": "Images/WhiteFlavour.jpeg",
    };

    const packagingImages = {
        "Classic Box": "Images/ClassicBox.jpeg",
        "Eco-Friendly Wrap": "Images/Eco-Friendly.jpeg",
        "Luxury Gift Pack": "Images/Luxary.jpeg"
    };

    // Populate flavor options dynamically
    const flavorQuestion = document.getElementById('flavorQuestion');
    const flavors = ["Milk Chocolate", "Dark Chocolate", "orange Chocalte", "white Chocalte"];
    flavors.forEach(flavor => {
        const input = document.createElement('input');
        input.type = 'radio';
        input.id = flavor;
        input.name = 'flavor';
        input.value = flavor;

        const label = document.createElement('label');
        label.setAttribute('for', flavor);
        label.textContent = flavor;

        flavorQuestion.appendChild(input);
        flavorQuestion.appendChild(label);
        flavorQuestion.appendChild(document.createElement('br'));
    });

    const packagingQuestion = document.getElementById('packagingQuestion');
    const packagingOptions = ["Classic Box", "Eco-Friendly Wrap", "Luxury Gift Pack"];
    packagingOptions.forEach(pack => {
        const input = document.createElement('input');
        input.type = 'radio';
        input.id = pack;
        input.name = 'packaging';
        input.value = pack;

        const label = document.createElement('label');
        label.setAttribute('for', pack);
        label.textContent = pack;

        packagingQuestion.appendChild(input);
        packagingQuestion.appendChild(label);
        packagingQuestion.appendChild(document.createElement('br'));
    });

    // Handle Next Button Click 
    document.getElementById('nextBtn').addEventListener('click', function () {
        const selectedFlavor = document.querySelector('input[name="flavor"]:checked');
        if (!selectedFlavor) {
            alert("Please select a flavor first!");
            return;
        }

        document.getElementById('flavorQuestion').classList.add('hidden');
        document.getElementById('packagingQuestion').classList.remove('hidden');

        document.getElementById('nextBtn').classList.add('hidden');
        document.getElementById('submitBtn').classList.remove('hidden');
    });

    // Handle Submit Button Click 
    document.getElementById('submitBtn').addEventListener('click', function () {
        const selectedPackaging = document.querySelector('input[name="packaging"]:checked');
        if (!selectedPackaging) {
            alert("Please select a packaging option first!");
            return;
        }

        const selectedFlavor = document.querySelector('input[name="flavor"]:checked').value;
        const selectedPack = selectedPackaging.value;

        document.getElementById('resultFlavor').textContent = `Flavor: ${selectedFlavor}`;
        document.getElementById('flavorImage').src = flavorImages[selectedFlavor] || "";
        document.getElementById('resultPackaging').textContent = `Packaging: ${selectedPack}`;
        document.getElementById('packagingImage').src = packagingImages[selectedPack] || "";

        document.getElementById('packagingQuestion').classList.add('hidden');
        document.getElementById('submitBtn').classList.add('hidden');

        // Show the Thank You section
        document.getElementById('thankYouSection').classList.remove('hidden');
    });

    document.getElementById('buyNowBtn').addEventListener('click', function () {
        // You can add a redirect or a modal to simulate the buying action
        window.location.href = "https://www.amazon.in/";  // Replace with your actual purchase URL
    });
});

//Accordian

let items = document.querySelectorAll("#accordian .item");

items.forEach((item) => {
    const header = item.querySelector(".header");

    header.addEventListener('click', () => {

        items.forEach((otherItem) => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle the clicked item
        item.classList.toggle('active');
    });
});





let currentSlide = 0;
const slider = document.getElementById('testimonial-slider');
const totalSlides = 7; // 
const dots = document.querySelectorAll('.dot');

// Mobile settings
const isMobile = window.innerWidth <= 768;
const slidesToShow = isMobile ? 1 : 3;
const slideWidth = isMobile ? window.innerWidth : 250;


function moveToSlide(index) {

    if (index >= totalSlides) index = 0;
    if (index < 0) index = totalSlides - 1;

    currentSlide = index;

    slider.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

    updateDots();
}


function updateDots() {
    dots.forEach(dot => dot.classList.remove('bg-opacity-50'));
    dots[currentSlide].classList.add('bg-opacity-100');
}

setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    moveToSlide(currentSlide);
}, 2000);

window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        moveToSlide(currentSlide);
    } else {

        moveToSlide(currentSlide);
    }
});

let cart = [];

function toggleCart() {
    document.body.classList.toggle('showCart');
}

function addToCart(productId, productName, productImage, productPrice) {
    const existingProduct = cart.find(item => item.productId === productId);

    if (existingProduct) {
        existingProduct.quantity += 1; // Increase quantity if already in the cart
    } else {
        cart.push({ productId, productName, productImage, productPrice, quantity: 1 });
    }

    toggleCart();
    updateCartUI();
}

// Function to update cart UI
function updateCartUI() {
    const cartContainer = document.querySelector('.listCart');
    const totalPriceElement = document.getElementById('totalPrice');

    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.productPrice * item.quantity;
        cartContainer.innerHTML += `
            <div class="item py-5">
                <img src="${item.productImage}" alt="${item.productName}">
                <div>${item.productName}</div>
                <div class="quantity">
                    <span onclick="updateQuantity(${item.productId}, -1)">-</span>
                    <span >${item.quantity}</span>
                    <span class=" bg-white w-3 h-3 rounded-full" onclick="updateQuantity(${item.productId}, 1)">+</span>
                </div>
                <div>$${item.productPrice}</div>
            </div>
        `;
    });

    totalPriceElement.innerText = total.toFixed(2);
}


function updateQuantity(productId, change) {
    const item = cart.find(item => item.productId === productId);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.productId !== productId);
        }
        updateCartUI();
    }
}

function checkout() {
    if (cart.length == 0) {
        alert("Enter Some Product First")
    } else {
        cart = [];
        updateCartUI();
        showModal();
    }
}


function showModal() {
    const modal = document.getElementById('orderModal');
    modal.classList.add('show');

    setTimeout(() => {
        modal.classList.remove('show');
    }, 3000);
}
