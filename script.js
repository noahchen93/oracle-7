// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', function() {
        const expanded = mobileMenuButton.getAttribute('aria-expanded') === 'true' || false;
        mobileMenuButton.setAttribute('aria-expanded', !expanded);
        mobileMenu.classList.toggle('hidden');
    });

    // Smooth scroll for navigation links
    const scrollLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // Scroll down button
    const scrollDownButton = document.getElementById('scroll-down');
    scrollDownButton.addEventListener('click', function() {
        const politicsSection = document.getElementById('politics');
        window.scrollTo({
            top: politicsSection.offsetTop - 80,
            behavior: 'smooth'
        });
    });

    // Add US flag background and Trump portrait
    drawFlagBackground();
    drawTrumpPortrait();
});

// Draw the US flag background
function drawFlagBackground() {
    const flagSvg = document.getElementById('flag-background');
    if (!flagSvg) return;

    // Set up the flag dimensions
    const width = 1200;
    const height = 600;
    
    flagSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    flagSvg.innerHTML = `
        <!-- Flag stripes -->
        <rect x="0" y="0" width="${width}" height="${height}" fill="#FFFFFF" />
        ${Array.from({length: 13}, (_, i) => 
            `<rect x="0" y="${i * (height / 13)}" width="${width}" height="${height / 13}" fill="${i % 2 === 0 ? '#B22234' : '#FFFFFF'}" />`
        ).join('')}
        
        <!-- Blue canton -->
        <rect x="0" y="0" width="${width * 0.4}" height="${height * (7/13)}" fill="#3C3B6E" />
        
        <!-- Stars -->
        ${generateStarGrid(width * 0.4, height * (7/13), 10, 9)}
    `;
}

// Generate stars for the flag
function generateStarGrid(width, height, rows, cols) {
    const stars = [];
    const starRadius = width * 0.025;
    const xSpacing = width / (cols + 1);
    const ySpacing = height / (rows + 1);
    
    for (let row = 1; row <= rows; row++) {
        const isEvenRow = row % 2 === 0;
        const colCount = isEvenRow ? cols - 1 : cols;
        const xOffset = isEvenRow ? xSpacing : 0;
        
        for (let col = 1; col <= colCount; col++) {
            const x = xOffset + col * xSpacing;
            const y = row * ySpacing;
            stars.push(drawStar(x, y, starRadius));
        }
    }
    
    return stars.join('');
}

// Draw a 5-point star
function drawStar(cx, cy, r) {
    const points = [];
    for (let i = 0; i < 5; i++) {
        const x1 = cx + r * Math.cos((i * 2 * Math.PI / 5) - Math.PI/2);
        const y1 = cy + r * Math.sin((i * 2 * Math.PI / 5) - Math.PI/2);
        const x2 = cx + r/2.5 * Math.cos(((i * 2 + 1) * Math.PI / 5) - Math.PI/2);
        const y2 = cy + r/2.5 * Math.sin(((i * 2 + 1) * Math.PI / 5) - Math.PI/2);
        
        points.push(x1 + ',' + y1, x2 + ',' + y2);
    }
    
    return `<polygon points="${points.join(' ')}" fill="#FFFFFF" />`;
}

// Draw Trump's stylized portrait
function drawTrumpPortrait() {
    const portraitSvg = document.getElementById('trump-portrait');
    if (!portraitSvg) return;
    
    // Simplified Trump portrait in SVG
    portraitSvg.innerHTML = `
    <defs>
        <linearGradient id="skin-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f9c58d" />
            <stop offset="100%" stop-color="#e2a76f" />
        </linearGradient>
        <linearGradient id="hair-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5d067" />
            <stop offset="100%" stop-color="#e6b83a" />
        </linearGradient>
        <linearGradient id="suit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1a365d" />
            <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="tie-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#dc2626" />
            <stop offset="100%" stop-color="#991b1b" />
        </linearGradient>
    </defs>
    
    <!-- Background circle -->
    <circle cx="200" cy="200" r="190" fill="white" />
    
    <!-- Suit -->
    <path d="M100,340 Q200,360 300,340 L300,500 L100,500 Z" fill="url(#suit-gradient)" />
    
    <!-- Shirt -->
    <path d="M150,335 Q200,350 250,335 L250,380 L150,380 Z" fill="white" />
    
    <!-- Tie -->
    <path d="M190,335 Q200,345 210,335 L220,390 Q200,400 180,390 Z" fill="url(#tie-gradient)" />
    
    <!-- Neck -->
    <path d="M160,300 Q200,310 240,300 L240,335 Q200,345 160,335 Z" fill="url(#skin-gradient)" />
    
    <!-- Face -->
    <ellipse cx="200" cy="200" rx="90" ry="110" fill="url(#skin-gradient)" />
    
    <!-- Hair -->
    <path d="M160,120 Q200,80 240,120 L240,150 Q228,135 215,137 Q205,138 200,145 Q195,138 185,137 Q172,135 160,150 Z" fill="url(#hair-gradient)" />
    <path d="M110,170 Q140,130 170,120 L160,150 Q150,140 125,170 Z" fill="url(#hair-gradient)" />
    <path d="M290,170 Q260,130 230,120 L240,150 Q250,140 275,170 Z" fill="url(#hair-gradient)" />
    
    <!-- Eyes -->
    <ellipse cx="170" cy="190" rx="15" ry="8" fill="white" />
    <ellipse cx="230" cy="190" rx="15" ry="8" fill="white" />
    <circle cx="170" cy="190" r="5" fill="#1e3a8a" />
    <circle cx="230" cy="190" r="5" fill="#1e3a8a" />
    
    <!-- Eyebrows -->
    <path d="M155,175 Q170,165 185,175" fill="none" stroke="#e6b83a" stroke-width="3" />
    <path d="M215,175 Q230,165 245,175" fill="none" stroke="#e6b83a" stroke-width="3" />
    
    <!-- Mouth -->
    <path d="M170,250 Q200,260 230,250" fill="none" stroke="#c2410c" stroke-width="2" />
    
    <!-- Wrinkles/Features -->
    <path d="M170,210 Q200,220 230,210" fill="none" stroke="#e2a76f" stroke-width="1" />
    <path d="M160,235 Q180,225 200,235" fill="none" stroke="#e2a76f" stroke-width="1" />
    <path d="M200,235 Q220,225 240,235" fill="none" stroke="#e2a76f" stroke-width="1" />
    `;
}

// Network button handlers
document.addEventListener('DOMContentLoaded', function() {
    const allBtn = document.getElementById('all-network-btn');
    const domesticBtn = document.getElementById('domestic-network-btn');
    const internationalBtn = document.getElementById('international-network-btn');
    
    if (!allBtn || !domesticBtn || !internationalBtn) return;
    
    const buttons = [allBtn, domesticBtn, internationalBtn];
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // This will be handled by the network graph JS
            const networkType = this.id.replace('-network-btn', '');
            window.updateNetworkGraph(networkType);
        });
    });
});
