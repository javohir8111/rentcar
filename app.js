/* ============================================
   QARA RENTCAR — Main Application JavaScript
   ============================================ */

const carsData = [
    { id: 1, name: 'Chevrolet Malibu', year: 2023, transmission: 'Avtomat', fuel: 'Benzin', category: 'sedan', pricePerDay: 350000, rating: 4.9, trips: 47, distance: 1.2, bgClass: 'sedan-bg', availability: 'Bugun - Yakshanba', ownerName: 'Sardor', ownerInitial: 'S', ownerColor: '#54A0FF', verified: true, ownerRating: 4.9, ownerTrips: 89, specs: { seats: 5, doors: 4, trunk: '450L', engine: '1.5T' }, description: 'Shinam va qulay sedan. Oilaga juda mos. Konditsioner, kamera, bluetooth mavjud.', rules: ['🚭 Chekish mumkin emas', '🐾 Hayvon yo\'q', '⛽ To\'liq bak qaytaring', '📍 Faqat shahar ichi'], location: 'Toshkent, Chilonzor' },
    { id: 2, name: 'Kia Sportage', year: 2024, transmission: 'Avtomat', fuel: 'Benzin', category: 'suv', pricePerDay: 450000, rating: 4.7, trips: 32, distance: 2.8, bgClass: 'suv-bg', availability: 'Shanba - Dushanba', ownerName: 'Jasur', ownerInitial: 'J', ownerColor: '#FF6B35', verified: true, ownerRating: 4.8, ownerTrips: 56, specs: { seats: 5, doors: 4, trunk: '540L', engine: '2.0' }, description: 'Kuchli SUV, sayohat va tog\' yo\'llari uchun ideal. Full opciya.', rules: ['🚭 Chekish mumkin emas', '⛽ To\'liq bak qaytaring', '🛣️ Shahardan tashqariga ruxsat'], location: 'Toshkent, Mirzo Ulug\'bek' },
    { id: 3, name: 'BYD Song Plus', year: 2024, transmission: 'Avtomat', fuel: 'Elektr', category: 'electric', pricePerDay: 500000, rating: 4.8, trips: 21, distance: 4.1, bgClass: 'electric-bg', availability: 'Bugun - Seshanba', ownerName: 'Nodir', ownerInitial: 'N', ownerColor: '#00D4AA', verified: true, ownerRating: 5.0, ownerTrips: 34, specs: { seats: 5, doors: 4, trunk: '425L', engine: 'EV' }, description: 'Zamonaviy elektromobil. 500 km zaryad. Autopilot, 360° kamera.', rules: ['🔌 Zaryad to\'liq qaytaring', '🚭 Chekish mumkin emas', '📍 Faqat shahar ichi'], location: 'Toshkent, Yunusobod' },
    { id: 4, name: 'Chevrolet Cobalt', year: 2022, transmission: 'Mexanika', fuel: 'Metan', category: 'economy', pricePerDay: 200000, rating: 4.5, trips: 112, distance: 3.5, bgClass: 'economy-bg', availability: 'Dushanba - Juma', ownerName: 'Bekzod', ownerInitial: 'B', ownerColor: '#9B59B6', verified: true, ownerRating: 4.6, ownerTrips: 145, specs: { seats: 5, doors: 4, trunk: '400L', engine: '1.5' }, description: 'Eng arzon va tejamkor variant. Metanda ishlaydi.', rules: ['🚭 Chekish mumkin emas', '⛽ To\'liq bak qaytaring', '📍 Faqat shahar ichi'], location: 'Toshkent, Sergeli' },
    { id: 5, name: 'Toyota Camry 70', year: 2023, transmission: 'Avtomat', fuel: 'Benzin', category: 'luxury', pricePerDay: 600000, rating: 4.9, trips: 65, distance: 5.2, bgClass: 'premium-bg', availability: 'Bugun - Payshanba', ownerName: 'Alisher', ownerInitial: 'A', ownerColor: '#E8FF00', verified: true, ownerRating: 5.0, ownerTrips: 98, specs: { seats: 5, doors: 4, trunk: '520L', engine: '2.5' }, description: 'Premium klass sedan. Biznes uchrashuvlar uchun ideal.', rules: ['🚭 Chekish mumkin emas', '🐾 Hayvon yo\'q', '⛽ To\'liq bak qaytaring'], location: 'Toshkent, Shayxontohur' },
    { id: 6, name: 'Hyundai Tucson', year: 2023, transmission: 'Avtomat', fuel: 'Benzin', category: 'suv', pricePerDay: 420000, rating: 4.6, trips: 38, distance: 6.1, bgClass: 'suv-bg', availability: 'Shanba - Chorshanba', ownerName: 'Doniyor', ownerInitial: 'D', ownerColor: '#FF4757', verified: true, ownerRating: 4.7, ownerTrips: 67, specs: { seats: 5, doors: 4, trunk: '510L', engine: '2.0' }, description: 'Zamonaviy crossover. Oilaviy sayohatlar uchun qulay.', rules: ['🚭 Chekish mumkin emas', '⛽ To\'liq bak qaytaring'], location: 'Toshkent, Yakkasaroy' },
    { id: 7, name: 'Chevrolet Tracker', year: 2024, transmission: 'Avtomat', fuel: 'Benzin', category: 'suv', pricePerDay: 380000, rating: 4.7, trips: 28, distance: 2.3, bgClass: 'suv-bg', availability: 'Bugun - Yakshanba', ownerName: 'Farrux', ownerInitial: 'F', ownerColor: '#00CCCC', verified: false, ownerRating: 4.5, ownerTrips: 15, specs: { seats: 5, doors: 4, trunk: '480L', engine: '1.5T' }, description: 'Yangi Tracker. Ixcham SUV, shahar uchun ideal.', rules: ['🚭 Chekish mumkin emas', '⛽ To\'liq bak qaytaring'], location: 'Toshkent, Olmazor' },
    { id: 8, name: 'Chevrolet Gentra', year: 2021, transmission: 'Mexanika', fuel: 'Metan', category: 'economy', pricePerDay: 180000, rating: 4.3, trips: 156, distance: 1.8, bgClass: 'economy-bg', availability: 'Har doim mavjud', ownerName: 'Otabek', ownerInitial: 'O', ownerColor: '#FF9F43', verified: true, ownerRating: 4.4, ownerTrips: 203, specs: { seats: 5, doors: 4, trunk: '400L', engine: '1.5' }, description: 'Eng ommabop va arzon mashina. Istalgan vaqtda tayyor.', rules: ['🚭 Chekish mumkin emas', '⛽ To\'liq bak qaytaring'], location: 'Toshkent, Uchtepa' }
];

function formatPrice(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

function showToast(icon, text) { const t = document.getElementById('toast'),
        ti = document.getElementById('toastIcon'),
        tt = document.getElementById('toastText'); if (!t) return;
    ti.textContent = icon;
    tt.textContent = text;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500); }

function getCarById(id) { return carsData.find(c => c.id === parseInt(id)); }

function getUrlParam(p) { return new URLSearchParams(window.location.search).get(p); }

function toggleFav(btn) { event.stopPropagation();
    btn.classList.toggle('active');
    showToast(btn.classList.contains('active') ? '❤️' : '💔', btn.classList.contains('active') ? "Sevimlilarga qo'shildi" : "Sevimlilardan olib tashlandi"); }

function createCarCard(car) {
    return `<div class="car-card" onclick="location.href='car-detail.html?id=${car.id}'">
        <div class="car-image">
            <div class="car-img-placeholder ${car.bgClass}">
                <svg width="120" height="60" viewBox="0 0 120 60" fill="none"><path d="M20 45C20 45 25 30 40 28L55 22H75L90 28C105 30 100 45 100 45" stroke="rgba(255,255,255,0.5)" stroke-width="2"/><circle cx="35" cy="47" r="6" stroke="rgba(255,255,255,0.5)" stroke-width="2"/><circle cx="85" cy="47" r="6" stroke="rgba(255,255,255,0.5)" stroke-width="2"/></svg>
            </div>
            <div class="car-badge"><span class="distance-badge">📍 ${car.distance} km</span></div>
            <button class="fav-btn" onclick="toggleFav(this)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
            <div class="car-availability">${car.availability}</div>
        </div>
        <div class="car-info">
            <div class="car-info-top"><h3>${car.name}</h3><div class="car-rating"><svg width="12" height="12" viewBox="0 0 24 24" fill="#E8FF00"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/></svg><span>${car.rating}</span></div></div>
            <div class="car-meta"><span>${car.year}</span><span class="dot">•</span><span>${car.transmission}</span><span class="dot">•</span><span>${car.fuel}</span></div>
            <div class="car-owner-row">
                <div class="owner-mini"><div class="owner-mini-avatar" style="background:${car.ownerColor}">${car.ownerInitial}</div><span>${car.ownerName}</span>${car.verified?'<svg width="14" height="14" viewBox="0 0 24 24" fill="#E8FF00"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10" stroke="#E8FF00" stroke-width="2" fill="none"/></svg>':''}</div>
                <div class="car-price"><span class="price-amount">${formatPrice(car.pricePerDay)}</span><span class="price-period">so'm/kun</span></div>
            </div>
        </div></div>`;
}

function createListCard(car) {
    return `<div class="list-card" onclick="location.href='car-detail.html?id=${car.id}'">
        <div class="list-card-img ${car.bgClass}"><svg width="80" height="45" viewBox="0 0 120 60" fill="none"><path d="M20 45C20 45 25 30 40 28L55 22H75L90 28C105 30 100 45 100 45" stroke="rgba(255,255,255,0.5)" stroke-width="2"/><circle cx="35" cy="47" r="5" stroke="rgba(255,255,255,0.5)" stroke-width="2"/><circle cx="85" cy="47" r="5" stroke="rgba(255,255,255,0.5)" stroke-width="2"/></svg></div>
        <div class="list-card-info"><h4>${car.name}</h4><p class="list-meta">${car.year} • ${car.transmission} • ${car.fuel}</p><div class="list-bottom"><span class="list-distance">📍 ${car.distance} km</span><span class="list-price">${formatPrice(car.pricePerDay)} <small>so'm/kun</small></span></div></div></div>`;
}