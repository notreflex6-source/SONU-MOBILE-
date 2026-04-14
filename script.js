document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle - Works on all pages
    const hamburger = document.querySelector('#hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
            spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(7px, -7px)' : 'none';
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                // Reset hamburger
                const spans = hamburger.querySelectorAll('span');
                spans.forEach(s => {
                    s.style.transform = 'none';
                    s.style.opacity = '1';
                });
            });
        });
    }

    // 2. Shop Filtering System - Only runs on shop.html
    const brandFilter = document.querySelector('#brand-filter');
    const conditionFilter = document.querySelector('#condition-filter');
    const sortFilter = document.querySelector('#sort-filter');
    const productGrid = document.querySelector('#product-grid');
    const productCards = document.querySelectorAll('.product-card');

    if (brandFilter && conditionFilter && productGrid) {
        const products = Array.from(productCards);

        function filterProducts() {
            const brand = brandFilter.value;
            const condition = conditionFilter.value;

            products.forEach(product => {
                const productBrand = product.getAttribute('data-brand');
                const productCondition = product.getAttribute('data-condition');

                if (!productBrand || !productCondition) return; // Skip preview cards on index

                const brandMatch = brand === 'all' || productBrand === brand;
                const conditionMatch = condition === 'all' || productCondition === condition;

                if (brandMatch && conditionMatch) {
                    product.style.display = 'block';
                    product.style.opacity = '0';
                    setTimeout(() => {
                        product.style.opacity = '1';
                    }, 10);
                } else {
                    product.style.display = 'none';
                }
            });
            
            sortProducts();
        }

        function sortProducts() {
            const sortBy = sortFilter.value;
            const visibleProducts = products.filter(p => p.style.display !== 'none');
            
            visibleProducts.sort((a, b) => {
                const priceA = parseInt(a.getAttribute('data-price') || "0");
                const priceB = parseInt(b.getAttribute('data-price') || "0");
                
                if (sortBy === 'lowest') return priceA - priceB;
                if (sortBy === 'highest') return priceB - priceA;
                return 0;
            });

            // Re-append in sorted order
            visibleProducts.forEach(p => productGrid.appendChild(p));
        }

        brandFilter.addEventListener('change', filterProducts);
        conditionFilter.addEventListener('change', filterProducts);
        if (sortFilter) sortFilter.addEventListener('change', sortProducts);
    }

    // 3. Contact Form Simulation - Only runs on contact.html (and index if present)
    const contactForm = document.querySelector('#contact-form');
    const submitBtn = document.querySelector('#submit-btn');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show loading state
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            // Simulate API call
            setTimeout(() => {
                submitBtn.innerText = 'Message Sent!';
                submitBtn.style.backgroundColor = '#34C759';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // 4. Update Header Sticky Active Link logic (Optional, since we have hardcoded active classes)
    // But nice to have for dynamic highlight if using one header
});
