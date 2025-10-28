// VISAN Website Scripts

// Mobile Menu Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Smooth Scroll
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Carousel functionality for Best Sellers
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const carouselTrack = document.getElementById('carousel-track');

if (nextBtn && prevBtn && carouselTrack) {
    let currentIndex = 0;
    
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % 3;
        carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
    
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + 3) % 3;
        carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
}

// Cart functionality
const cartButton = document.getElementById('cart-button');
const cartOverlay = document.getElementById('cart-overlay');
const closeCart = document.getElementById('close-cart');

if (cartButton) {
    cartButton.addEventListener('click', () => {
        cartOverlay.style.display = 'flex';
    });
}

if (closeCart) {
    closeCart.addEventListener('click', () => {
        cartOverlay.style.display = 'none';
    });
}

// Chatbot functionality
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const closeChatbot = document.getElementById('close-chatbot');

if (chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.style.display = 'flex';
    });
}

if (closeChatbot) {
    closeChatbot.addEventListener('click', () => {
        chatbotWindow.style.display = 'none';
    });
}

// Countdown Timer
function updateCountdown() {
    // Get the current date
    const now = new Date();
    
    // Set target date to October 31 of the current year
    const targetDate = new Date(now.getFullYear(), 9, 31, 23, 59, 59); // Month 9 = October
    
    // If October 31 has already passed this year, set it to next year
    if (targetDate < now) {
        targetDate.setFullYear(now.getFullYear() + 1);
    }
    
    // Calculate the difference
    const diff = targetDate - now;
    
    if (diff > 0) {
        // Calculate days, hours, minutes, and seconds
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Update the countdown display
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
}

// Initialize countdown and update every second
if (document.getElementById('countdown')) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

