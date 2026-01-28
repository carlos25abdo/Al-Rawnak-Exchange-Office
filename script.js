// Sticky Header Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Simulated Exchange Rates Data
const exchangeRates = [
    { name: 'الدولار الأمريكي', code: 'USD', buy: '4.85', sell: '4.88', trend: 'up' },
    { name: 'اليورو الأوروبي', code: 'EUR', buy: '5.25', sell: '5.30', trend: 'down' },
    { name: 'الجنيه الإسترليني', code: 'GBP', buy: '6.15', sell: '6.22', trend: 'up' },
    { name: 'الليرة التركية', code: 'TRY', buy: '0.15', sell: '0.16', trend: 'down' },
    { name: 'الدرهم الإماراتي', code: 'AED', buy: '1.32', sell: '1.34', trend: 'stable' },
];

function populateRates() {
    const container = document.getElementById('rates-body');
    if (!container) return;

    container.innerHTML = exchangeRates.map(rate => `
        <tr>
            <td>${rate.name}</td>
            <td><strong>${rate.code}</strong></td>
            <td class="rate-buy">${rate.buy}</td>
            <td class="rate-sell">
                ${rate.sell} 
                <i class="fas fa-caret-${rate.trend === 'up' ? 'up rate-up' : rate.trend === 'down' ? 'down rate-down' : 'right'}"></i>
            </td>
        </tr>
    `).join('');
}

// Mobile Menu Toggle (Simplified)
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#0f172a';
        navLinks.style.padding = '20px';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    populateRates();
    
    // Smooth scrolling for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
