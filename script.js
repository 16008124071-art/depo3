document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. AÇILIR/KAPANIR (TOGGLE) MENÜ İŞLEVİ
    // ==========================================
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const contentBoxes = document.querySelectorAll('.toggle-content-box');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            // Eğer hedef kutu bulunamazsa dur
            if (!targetContent) return;

            // Tıklanan buton zaten aktif mi?
            const isAlreadyActive = button.classList.contains('active');

            // 1. Adım: Her şeyi kapat ve sıfırla
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            contentBoxes.forEach(box => {
                box.style.display = 'none'; // Kutuyu gizle
            });

            // 2. Adım: Eğer daha önce kapalıysa, şimdi aç
            if (!isAlreadyActive) {
                button.classList.add('active'); // Butonu kırmızı yap
                targetContent.style.display = 'block'; // İçeriği göster
                
                // Açılan kutuya yavaşça kaydır
                setTimeout(() => {
                    targetContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        });
    });

    // ==========================================
    // 2. ÇOKLU SLIDER (GALERİ) İŞLEVİ
    // ==========================================
    // Sayfadaki TÜM slider kapsayıcılarını bulur (Tesisler, Sevkiyatlar vb.)
    const allSliders = document.querySelectorAll('.slider-container');

    allSliders.forEach(container => {
        // Her bir slider için özel elemanları seçiyoruz
        const wrapper = container.querySelector('.slider-wrapper');
        const images = container.querySelectorAll('.slider-image');
        const prevBtn = container.querySelector('.prev'); // .slider-button.prev
        const nextBtn = container.querySelector('.next'); // .slider-button.next

        // Eğer slider yapısı bozuksa veya resim yoksa bu kutuyu atla
        if (!wrapper || images.length === 0) return;

        let currentIndex = 0;
        const totalImages = images.length;
        let slideInterval;

        // Resim sayısı 1 veya daha az ise butonları gizle
        if (totalImages <= 1) {
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
            return;
        }

        // Slider'ı hareket ettiren fonksiyon
        const updateSlider = () => {
            const offset = -currentIndex * 100; // %100 kaydır
            wrapper.style.transform = `translateX(${offset}%)`;
        };

        // Otomatik kaydırmayı başlatan fonksiyon
        const startAutoSlide = () => {
            clearInterval(slideInterval); // Öncekini temizle
            slideInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % totalImages;
                updateSlider();
            }, 5000); // 5 saniyede bir değişir
        };

        // İLERİ BUTONU
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Tıklama sorunlarını önler
                currentIndex = (currentIndex + 1) % totalImages;
                updateSlider();
                startAutoSlide(); // Süreyi sıfırla
            });
        }

        // GERİ BUTONU
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                currentIndex = (currentIndex - 1 + totalImages) % totalImages;
                updateSlider();
                startAutoSlide();
            });
        }

        // Başlangıçta çalıştır
        startAutoSlide();
    });

});