/**
 * LuxeEstates - Global JS Logic
 */

// Property Data Injection
const properties = [
    {
        id: 1,
        title: "The Bel Air Mansion",
        price: "$35,000,000",
        location: "Bel Air, Los Angeles",
        type: "estate",
        beds: 7,
        baths: 9,
        sqft: "18,500",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Skyline Penthouse",
        price: "$12,500,000",
        location: "Manhattan, New York",
        type: "penthouse",
        beds: 4,
        baths: 4,
        sqft: "5,200",
        image: "https://images.unsplash.com/photo-1600607687981-807e158d601d?q=80&w=1600&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Oceanfront Villa",
        price: "$18,900,000",
        location: "Miami Beach, Florida",
        type: "villa",
        beds: 5,
        baths: 6,
        sqft: "8,800",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Modern Architectural Masterpiece",
        price: "$22,000,000",
        location: "Hollywood Hills, CA",
        type: "villa",
        beds: 4,
        baths: 5,
        sqft: "6,900",
        image: "https://images.unsplash.com/photo-1627344933390-53bc31fb4011?q=80&w=1600&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "The Palm Jumeirah Estate",
        price: "$45,000,000",
        location: "Dubai, UAE",
        type: "estate",
        beds: 8,
        baths: 10,
        sqft: "22,000",
        image: "https://images.unsplash.com/photo-1545083036-b17581db3d66?q=80&w=1600&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Central Park View Penthouse",
        price: "$16,000,000",
        location: "Billionaires' Row, NY",
        type: "penthouse",
        beds: 3,
        baths: 4,
        sqft: "4,100",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop"
    }
];

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            // Change toggle menu icon color if mobile
            document.querySelector('.menu-toggle').style.color = "var(--color-dark)";
        } else {
            navbar.classList.remove('scrolled');
            // Revert toggle menu color
            document.querySelector('.menu-toggle').style.color = "var(--color-white)";
        }
    });

    // 2. Render Properties
    const grid = document.getElementById('properties-grid');
    
    function renderProperties(list) {
        grid.innerHTML = '';
        if (list.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2rem; margin: 2rem 0;">No properties match your criteria.</p>';
            return;
        }

        list.forEach((prop, index) => {
            const delayClass = (index % 3) === 0 ? '' : ((index % 3) === 1 ? 'delay-1' : 'delay-2');
            
            const card = document.createElement('div');
            card.className = `property-card fade-up ${delayClass}`;
            
            card.innerHTML = `
                <div class="card-badge">For Sale</div>
                <div class="card-img">
                    <img src="${prop.image}" alt="${prop.title}">
                </div>
                <div class="card-content">
                    <div class="card-price">${prop.price}</div>
                    <h3 class="card-title">${prop.title}</h3>
                    <div class="card-location">
                        <i class="fas fa-map-marker-alt"></i> ${prop.location}
                    </div>
                    <div class="card-details">
                        <div class="detail-item">
                            <i class="fas fa-bed"></i> ${prop.beds} Beds
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-bath"></i> ${prop.baths} Baths
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-vector-square"></i> ${prop.sqft} sqft
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        // Re-observe new elements for animation
        observeElements();
    }

    renderProperties(properties);

    // 3. Search Logic
    document.getElementById('search-btn').addEventListener('click', () => {
        const locationQuery = document.getElementById('search-location').value.toLowerCase();
        const typeQuery = document.getElementById('search-type').value;

        // Filter
        const filtered = properties.filter(prop => {
            const matchesLocation = prop.location.toLowerCase().includes(locationQuery);
            const matchesType = typeQuery === 'all' || prop.type === typeQuery;
            return matchesLocation && matchesType;
        });

        // Scroll to featured section softly
        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
        
        renderProperties(filtered);
    });

    // 4. Scroll Animations (Intersection Observer)
    function observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        });

        const elements = document.querySelectorAll('.fade-up, .fade-in');
        elements.forEach(el => observer.observe(el));
    }
    
    // Initial observation call
    observeElements();
});
