/**
 * Bakes Behind - Premium Bakery & Café
 * Main JavaScript File (Production-Ready)
 * Version: 1.1 - Fully Implemented Premium Sections
 * 
 * Contains:
 * - Product Database (JSON)
 * - Page Loading Animation
 * - Sticky Header & Scroll Progress
 * - Hamburger Mobile Menu
 * - Dynamic Product Rendering with Search & Category Filters
 * - Statistics Counter Animation
 * - Interactive Cake Customizer with Live Estimates
 * - WhatsApp API Integrations for Bookings & Enquiries
 * - Testimonial Slider & Dynamic Review Submission
 * - Masonry Gallery Lightbox Modal
 * - FAQ Accordion Toggle
 * - Live Business Hours Status Checker
 * - Scroll Reveal Animations
 */

// ==========================================
// 1. ADMIN-READY PRODUCT JSON DATABASE
// ==========================================
const products = [
  // --- CAKES ---
  {
    id: "belgian-chocolate-truffle",
    name: "Belgian Chocolate Truffle Cake",
    category: "cakes",
    subCategory: "Birthday Cakes",
    description: "Rich, dense layers of signature dark Belgian chocolate ganache, moist crumb, topped with organic cocoa nibs.",
    price: 1200,
    rating: 4.9,
    reviewsCount: 154,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    badge: "Bestseller",
    isBestseller: true
  },
  {
    id: "madagascar-vanilla-berry",
    name: "Madagascar Vanilla Bean & Berry",
    category: "cakes",
    subCategory: "Birthday Cakes",
    description: "Light vanilla sponge infused with organic Madagascar vanilla pod syrup and layered with fresh raspberry compote.",
    price: 1150,
    rating: 4.8,
    reviewsCount: 92,
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh Fruit",
    isBestseller: false
  },
  {
    id: "royal-red-velvet",
    name: "Royal Red Velvet Cake",
    category: "cakes",
    subCategory: "Theme Cakes",
    description: "Velvety cocoa sponge, striking crimson hues, layered with premium French cream cheese frosting and gold dusting.",
    price: 1300,
    rating: 4.9,
    reviewsCount: 118,
    image: "https://images.unsplash.com/photo-1616260841936-7481a5a7079f?auto=format&fit=crop&w=600&q=80",
    badge: "Royal Choice",
    isBestseller: true
  },
  {
    id: "salted-caramel-hazelnut",
    name: "Salted Caramel Hazelnut Praline",
    category: "cakes",
    subCategory: "Wedding Cakes",
    description: "Salted butter caramel cream, roasted Turkish hazelnuts, and dark sponge layers. Perfectly balanced sweet & salty profile.",
    price: 1400,
    rating: 4.7,
    reviewsCount: 86,
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    badge: "Trending",
    isBestseller: false
  },
  {
    id: "pistachio-rose",
    name: "Premium Persian Pistachio & Rose",
    category: "cakes",
    subCategory: "Wedding Cakes",
    description: "Finely ground organic Iranian pistachios, whipped white chocolate frosting infused with culinary rose water.",
    price: 1600,
    rating: 5.0,
    reviewsCount: 74,
    image: "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=600&q=80",
    badge: "Chef's Special",
    isBestseller: true
  },

  // --- PASTRIES & COOKIES ---
  {
    id: "french-butter-croissant",
    name: "French Butter Croissant",
    category: "pastries",
    subCategory: "Pastries",
    description: "Classic 72-hour laminated French sourdough pastry, crafted with imported AOP Brittany butter for crispy, golden honeycomb layers.",
    price: 180,
    rating: 4.9,
    reviewsCount: 320,
    image: "assets/images/croissant.png",
    badge: "Signature",
    isBestseller: true
  },
  {
    id: "chocolate-pain-au-chocolat",
    name: "Pain au Chocolat",
    category: "pastries",
    subCategory: "Pastries",
    description: "Flaky buttery puff pastry filled with two premium sticks of dark Valrhona French chocolate.",
    price: 220,
    rating: 4.8,
    reviewsCount: 145,
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80",
    badge: "",
    isBestseller: false
  },
  {
    id: "blueberry-cheese-tart",
    name: "Blueberry Cheese Tart",
    category: "pastries",
    subCategory: "Pastries",
    description: "Crumbly sweet crust shell filled with smooth, baked cream cheese and topped with wild Canadian blueberries.",
    price: 240,
    rating: 4.7,
    reviewsCount: 98,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80",
    badge: "Chef's Choice",
    isBestseller: false
  },
  {
    id: "red-velvet-cupcake",
    name: "Red Velvet Cream Cupcake",
    category: "pastries",
    subCategory: "Cupcakes",
    description: "Miniature red velvet cake topped with a generous swirl of cream cheese icing and edible silver pearls.",
    price: 120,
    rating: 4.6,
    reviewsCount: 88,
    image: "assets/images/cake.png",
    badge: "",
    isBestseller: false
  },
  {
    id: "double-chocolate-cookie",
    name: "Double Chocolate Chunk Cookie",
    category: "pastries",
    subCategory: "Cookies",
    description: "Chewy, fudge-like cookie packed with premium dark and milk chocolate chunks. Finished with flakes of sea salt.",
    price: 150,
    rating: 4.9,
    reviewsCount: 210,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
    badge: "Bestseller",
    isBestseller: true
  },

  // --- SAVORIES ---
  {
    id: "sourdough-margherita-pizza",
    name: "Sourdough Margherita Pizza",
    category: "savory",
    subCategory: "Pizza",
    description: "Neapolitan style crust made from 48-hour fermented sourdough, topped with organic San Marzano tomato sauce and fresh buffalo mozzarella.",
    price: 490,
    rating: 4.8,
    reviewsCount: 167,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh Baked",
    isBestseller: true
  },
  {
    id: "pesto-chicken-sandwich",
    name: "Gourmet Pesto Chicken Sandwich",
    category: "savory",
    subCategory: "Sandwich",
    description: "Grilled organic chicken breast, housespun basil pesto, heirloom tomato slices, and fresh arugula toasted inside a crusty sourdough panini.",
    price: 380,
    rating: 4.8,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=600&q=80",
    badge: "Lunch Favorite",
    isBestseller: false
  },
  {
    id: "artisanal-veggie-burger",
    name: "Artisanal Quinoa & Veggie Burger",
    category: "savory",
    subCategory: "Burger",
    description: "Spiced quinoa and vegetable patty, melted mature cheddar, caramelized onions, and house burger sauce in a warm toasted brioche bun.",
    price: 350,
    rating: 4.6,
    reviewsCount: 78,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    badge: "New",
    isBestseller: false
  },

  // --- BEVERAGES ---
  {
    id: "artisanal-espresso-latte",
    name: "Artisanal Flat White / Latte",
    category: "beverages",
    subCategory: "Coffee",
    description: "Double shot of single-origin Sidamo Ethiopian Arabica espresso, pulled slowly and combined with micro-foamed organic dairy milk.",
    price: 240,
    rating: 4.9,
    reviewsCount: 420,
    image: "assets/images/coffee.png",
    badge: "Popular",
    isBestseller: true
  },
  {
    id: "iced-salted-caramel-macchiato",
    name: "Iced Salted Caramel Macchiato",
    category: "beverages",
    subCategory: "Cold Coffee",
    description: "Chilled espresso, milk, house vanilla syrup, poured over ice and layered with caramel drizzle and premium sea salt flakes.",
    price: 280,
    rating: 4.8,
    reviewsCount: 198,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
    badge: "Summer Special",
    isBestseller: false
  },
  {
    id: "belgian-chocolate-milkshake",
    name: "Belgian Fudge Milkshake",
    category: "beverages",
    subCategory: "Milkshakes",
    description: "Double scoop of house chocolate gelato, Belgian cocoa syrup, and chilled organic milk. Topped with whipped cream and chocolate shavings.",
    price: 320,
    rating: 4.9,
    reviewsCount: 132,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    badge: "Indulgent",
    isBestseller: false
  }
];

// ==========================================
// 2. CLIENT-CONFIRMED DETAILS & CONSTANTS
// ==========================================
const STORE_WHATSAPP_NUMBER = "919876543210"; // Country code + mobile number (No + sign or spaces)

// ==========================================
// 3. INITIAL STATE & ELEMENT REFERENCES
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Common Elements
  const loadingOverlay = document.getElementById("loading-overlay");
  const navbarHeader = document.getElementById("navbar-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const scrollToTopBtn = document.getElementById("scroll-to-top");
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  
  // Customizer Elements
  const flavourSelect = document.getElementById("cake-flavour");
  const weightSelect = document.getElementById("cake-weight");
  const designSelect = document.getElementById("cake-design");
  const messageInput = document.getElementById("cake-message");
  const dateInput = document.getElementById("cake-date");
  const instructionsInput = document.getElementById("cake-instructions");
  const cakeNameInput = document.getElementById("cake-name");
  const cakePhoneInput = document.getElementById("cake-phone");
  
  const summaryBase = document.getElementById("summary-base");
  const summaryFlavour = document.getElementById("summary-flavour");
  const summaryDesign = document.getElementById("summary-design");
  const summaryTotal = document.getElementById("summary-total");
  const formCakeCustomizer = document.getElementById("form-cake-customizer");
  
  // Booking & Catering Forms
  const formTableBooking = document.getElementById("form-table-booking");
  const formEventInquiry = document.getElementById("form-event-inquiry");
  
  // Contact & Newsletter Forms
  const formContactUs = document.getElementById("form-contact-us");
  const contactSuccessAlert = document.getElementById("contact-form-success");
  const formNewsletter = document.getElementById("form-newsletter");
  const newsletterSuccessAlert = document.getElementById("newsletter-success");

  // ==========================================
  // 4. LOADING ANIMATION FADE-OUT
  // ==========================================
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loadingOverlay) {
        loadingOverlay.classList.add("hidden");
      }
      // Initialize Lucide icons on page load
      if (window.lucide) {
        window.lucide.createIcons();
      }
      // Trigger counter animations
      initStatsCounters();
    }, 600); // Small, elegant buffer for premium feel
  });

  // Backup loading close in case load event takes too long due to external CDNs
  setTimeout(() => {
    if (loadingOverlay && !loadingOverlay.classList.contains("hidden")) {
      loadingOverlay.classList.add("hidden");
    }
  }, 3500);

  // Set min dates for calendar selectors to avoid choosing past dates
  const todayDateStr = new Date().toISOString().split("T")[0];
  if (dateInput) dateInput.setAttribute("min", todayDateStr);
  const bookingDateEl = document.getElementById("booking-date");
  if (bookingDateEl) bookingDateEl.setAttribute("min", todayDateStr);
  const eventDateEl = document.getElementById("event-date");
  if (eventDateEl) eventDateEl.setAttribute("min", todayDateStr);

  // ==========================================
  // 5. STICKY NAVIGATION & SCROLL PROGRESS
  // ==========================================
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Scroll progress bar
    if (scrollProgress && docHeight > 0) {
      const scrollPercent = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${scrollPercent}%`;
    }
    
    // Sticky navbar header
    if (navbarHeader) {
      if (scrollTop > 50) {
        navbarHeader.classList.add("scrolled");
      } else {
        navbarHeader.classList.remove("scrolled");
      }
    }
    
    // Scroll-to-Top Button
    if (scrollToTopBtn) {
      if (scrollTop > 300) {
        scrollToTopBtn.classList.add("active");
      } else {
        scrollToTopBtn.classList.remove("active");
      }
    }
    
    // Highlight Active Link in Navbar
    highlightActiveNavLink(scrollTop);
  });

  // Active link highlighting checker
  const navSections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav .nav-link");

  function highlightActiveNavLink(scrollPos) {
    let currentActiveId = "";
    
    navSections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentActiveId = sectionId;
      }
    });

    // Fallback for very top of the page
    if (scrollPos < 100) {
      currentActiveId = "home";
    }

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentActiveId}`) {
        link.classList.add("active");
      }
    });
  }

  // Scroll to Top action
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // ==========================================
  // 6. HAMBURGER MOBILE MENU TOGGLE
  // ==========================================
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isExpanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", !isExpanded);
      mobileMenu.classList.toggle("active");
      
      // Prevent body scrolling when menu is active
      document.body.style.overflow = !isExpanded ? "hidden" : "visible";
    });

    // Close mobile menu when links are clicked
    const mobileLinks = document.querySelectorAll(".mobile-link");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("active");
        document.body.style.overflow = "visible";
      });
    });
  }

  // ==========================================
  // 7. ANIMATED STATISTICS COUNTERS
  // ==========================================
  function initStatsCounters() {
    const counterElements = document.querySelectorAll(".stat-number, .count-value");
    
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15
    };
    
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const targetValue = parseInt(el.getAttribute("data-target"), 10);
          animateCounter(el, targetValue);
          observer.unobserve(el); // Count only once
        }
      });
    }, observerOptions);
    
    counterElements.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(element, target) {
    const duration = 2000; // 2 seconds animation
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic: f(t) = t * (2 - t)
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);
      
      // Format large values with commas
      if (target >= 1000) {
        element.textContent = currentValue.toLocaleString("en-IN");
      } else {
        element.textContent = currentValue;
      }
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target >= 1000 ? target.toLocaleString("en-IN") : target;
      }
    }
    
    requestAnimationFrame(updateCounter);
  }

  // ==========================================
  // 8. PRODUCT RENDERER, SEARCH, & FILTERS
  // ==========================================
  const bestsellersGrid = document.getElementById("bestsellers-grid");
  const menuProductsGrid = document.getElementById("menu-products-grid");
  const menuSearch = document.getElementById("menu-search");
  const menuTabBtns = document.querySelectorAll(".menu-tab-btn");

  let activeMenuFilter = "all";
  let activeSearchQuery = "";

  // Render function for cards
  function createProductCardHTML(product) {
    const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
    const starsHTML = generateStarIconsHTML(product.rating);
    
    // Check if the product has a cake flavor we can match to pre-fill customizer
    let customizerDataAttr = "";
    if (product.category === "cakes") {
      // Find matching value inside flavour option dropdown
      const isMatch = Array.from(flavourSelect.options).some(opt => opt.value === product.id || product.id.includes(opt.value));
      if (isMatch) {
        const flavourVal = Array.from(flavourSelect.options).find(opt => opt.value === product.id || product.id.includes(opt.value)).value;
        customizerDataAttr = `data-flavour-select="${flavourVal}"`;
      }
    }

    return `
      <div class="product-card reveal">
        ${badgeHTML}
        <div class="product-img-wrapper">
          <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
          <div class="product-overlay">
            ${product.category === "cakes" 
              ? `<a href="#booking-section" ${customizerDataAttr} class="btn btn-primary btn-sm ripple btn-order-custom-cake">Order Custom</a>`
              : `<a href="#booking-section" class="btn btn-primary btn-sm ripple">Enquire Now</a>`
            }
          </div>
        </div>
        <div class="product-details">
          <div class="product-rating">
            ${starsHTML}
            <span class="rating-text">(${product.rating} / ${product.reviewsCount} reviews)</span>
          </div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">₹${product.price.toLocaleString("en-IN")}</span>
            ${product.category === "cakes"
              ? `<a href="#booking-section" ${customizerDataAttr} class="btn btn-outline btn-sm ripple btn-order-custom-cake">Design Cake</a>`
              : `<a href="#booking-section" class="btn btn-outline btn-sm ripple">Order</a>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function generateStarIconsHTML(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsStr = "";
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        starsStr += '<i data-lucide="star" class="star-filled"></i>';
      } else if (i === fullStars + 1 && hasHalfStar) {
        starsStr += '<i data-lucide="star" class="star-filled"></i>'; // Lucide doesn't have an easy half star without complex paths, so we fill it.
      } else {
        starsStr += '<i data-lucide="star"></i>';
      }
    }
    return starsStr;
  }

  // Render bestseller products
  function renderBestsellers() {
    if (!bestsellersGrid) return;
    const bestsellerItems = products.filter(p => p.isBestseller);
    bestsellersGrid.innerHTML = bestsellerItems.map(createProductCardHTML).join("");
  }

  // Render general menu items with filters
  function renderMenu() {
    if (!menuProductsGrid) return;
    
    let filteredItems = products;
    
    // Category tab filter
    if (activeMenuFilter !== "all") {
      filteredItems = filteredItems.filter(p => p.category === activeMenuFilter);
    }
    
    // Search query filter
    if (activeSearchQuery.trim() !== "") {
      const q = activeSearchQuery.toLowerCase().trim();
      filteredItems = filteredItems.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q)
      );
    }
    
    if (filteredItems.length === 0) {
      menuProductsGrid.innerHTML = `
        <div class="full-width text-center" style="grid-column: 1 / -1; padding: var(--spacing-xl) 0;">
          <i data-lucide="info" class="icon-gold" style="width: 48px; height: 48px; margin-bottom: var(--spacing-sm);"></i>
          <h4 style="color: var(--color-brown); font-size: 1.25rem;">No gourmet items found</h4>
          <p style="color: var(--color-text-light);">Try adjusting your search terms or filter tabs.</p>
        </div>
      `;
    } else {
      menuProductsGrid.innerHTML = filteredItems.map(createProductCardHTML).join("");
    }
    
    // Refresh Lucide Icons since content is dynamically injected
    if (window.lucide) {
      window.lucide.createIcons();
    }
    
    // Wire up the dynamic customizer click events on newly rendered product cards
    attachOrderCakeEvents();
  }

  // Tabs event binding
  menuTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      menuTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeMenuFilter = btn.getAttribute("data-filter");
      renderMenu();
    });
  });

  // Search input binding with debounce logic
  let searchDebounceTimeout;
  if (menuSearch) {
    menuSearch.addEventListener("input", (e) => {
      clearTimeout(searchDebounceTimeout);
      searchDebounceTimeout = setTimeout(() => {
        activeSearchQuery = e.target.value;
        renderMenu();
      }, 300);
    });
  }

  // Initial renders
  renderBestsellers();
  renderMenu();

  // ==========================================
  // 9. DYNAMIC CAKE CUSTOMIZER (LIVE INVOICING)
  // ==========================================
  function updateCustomizerEstimate() {
    if (!flavourSelect || !weightSelect || !designSelect) return;
    
    const selectedWeightOpt = weightSelect.options[weightSelect.selectedIndex];
    const baseWeightPrice = parseFloat(selectedWeightOpt.getAttribute("data-weight-price")) || 0;
    
    const selectedFlavourOpt = flavourSelect.options[flavourSelect.selectedIndex];
    const flavourMultiplier = parseFloat(selectedFlavourOpt.getAttribute("data-price-multiplier")) || 1.0;
    
    const selectedDesignOpt = designSelect.options[designSelect.selectedIndex];
    const designDetailPrice = parseFloat(selectedDesignOpt.getAttribute("data-design-price")) || 0;
    
    // Calculation: (Base weight price * flavour multiplier) + design tier detail price
    const flavourPremiumVal = Math.round(baseWeightPrice * (flavourMultiplier - 1));
    const estimatedTotalVal = baseWeightPrice + flavourPremiumVal + designDetailPrice;
    
    // Update live text labels
    if (summaryBase) summaryBase.textContent = `₹${baseWeightPrice.toLocaleString("en-IN")}`;
    if (summaryFlavour) {
      summaryFlavour.textContent = flavourPremiumVal >= 0 
        ? `₹+${flavourPremiumVal.toLocaleString("en-IN")}` 
        : `₹-${Math.abs(flavourPremiumVal).toLocaleString("en-IN")}`;
    }
    if (summaryDesign) summaryDesign.textContent = `₹+${designDetailPrice.toLocaleString("en-IN")}`;
    if (summaryTotal) summaryTotal.textContent = `₹${estimatedTotalVal.toLocaleString("en-IN")}`;
  }

  // Bind change listeners to trigger immediate price estimate recalculations
  if (flavourSelect) flavourSelect.addEventListener("change", updateCustomizerEstimate);
  if (weightSelect) weightSelect.addEventListener("change", updateCustomizerEstimate);
  if (designSelect) designSelect.addEventListener("change", updateCustomizerEstimate);
  
  // Calculate once on DOM load
  updateCustomizerEstimate();

  // Function to bind click to cake buttons in catalog, pulling selection details
  function attachOrderCakeEvents() {
    const orderCakeBtns = document.querySelectorAll(".btn-order-custom-cake");
    orderCakeBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        const targetFlavour = btn.getAttribute("data-flavour-select");
        if (targetFlavour && flavourSelect) {
          flavourSelect.value = targetFlavour;
          updateCustomizerEstimate();
          
          // Switch booking tabs to custom cake form
          const customizerTabBtn = document.querySelector('[data-form="cake-customizer"]');
          if (customizerTabBtn) {
            customizerTabBtn.click();
          }
        }
      });
    });
  }

  // ==========================================
  // 10. INTERACTIVE FORM BOOKING TABS
  // ==========================================
  const bookingTabBtns = document.querySelectorAll(".booking-tab-btn");
  const bookingForms = document.querySelectorAll(".booking-form");

  bookingTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      bookingTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const targetFormId = `form-${btn.getAttribute("data-form")}`;
      bookingForms.forEach(form => {
        if (form.getAttribute("id") === targetFormId) {
          form.classList.add("active-form");
        } else {
          form.classList.remove("active-form");
        }
      });
    });
  });

  // ==========================================
  // 11. FORM WHATSAPP TRIGGERS
  // ==========================================

  // --- Form A: Custom Cake Submission ---
  if (formCakeCustomizer) {
    formCakeCustomizer.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = cakeNameInput.value.trim();
      const phone = cakePhoneInput.value.trim();
      const flavour = flavourSelect.options[flavourSelect.selectedIndex].text;
      const weight = weightSelect.options[weightSelect.selectedIndex].text.split(" (")[0]; // Extracted weight string
      const design = designSelect.options[designSelect.selectedIndex].text.split(" - ")[0]; // Extracted design name
      const message = messageInput.value.trim() || "No message";
      const date = dateInput.value;
      const instructions = instructionsInput.value.trim() || "No special instructions";
      
      const baseEstimate = summaryBase.textContent;
      const flavourPremium = summaryFlavour.textContent;
      const designEstimate = summaryDesign.textContent;
      const estimatedTotal = summaryTotal.textContent;

      const whatsappText = `🎂 *Bakes Behind - Custom Cake Designer Inquiry* 🎂
---------------------------------------------
*Customer Details:*
• Name: ${name}
• Contact: ${phone}

*Custom Cake Configuration:*
• Flavour Selection: ${flavour}
• Cake Size/Weight: ${weight}
• Design Theme: ${design}
• Message on Cake: "${message}"
• Target Delivery Date: ${date}
• Special Instructions: ${instructions}

*Estimated Pricing Invoice:*
• Base Weight Price: ${baseEstimate}
• Flavour Premium: ${flavourPremium}
• Design Level Fee: ${designEstimate}
---------------------------------------------
*Estimated Price:* ${estimatedTotal}
---------------------------------------------
_This is an initial order inquiry. Please contact me to confirm layout complexity._`;

      const whatsappUrl = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  // --- Form B: Table Reservation Submission ---
  if (formTableBooking) {
    formTableBooking.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("booking-name").value.trim();
      const phone = document.getElementById("booking-phone").value.trim();
      const guests = document.getElementById("booking-guests").value;
      const date = document.getElementById("booking-date").value;
      const time = document.getElementById("booking-time").value;
      const seating = document.getElementById("booking-seating").options[document.getElementById("booking-seating").selectedIndex].text;
      const requests = document.getElementById("booking-special").value.trim() || "No special requests";

      const whatsappText = `📅 *Bakes Behind - Café Table Booking Reservation* 📅
---------------------------------------------
*Guest Information:*
• Full Name: ${name}
• Mobile Number: ${phone}

*Reservation Details:*
• Number of Guests: ${guests} Person(s)
• Date of Booking: ${date}
• Selected Time Slot: ${time}
• Seating Preference: ${seating}
• Special Notes/Occasion: ${requests}
---------------------------------------------
_Please confirm table availability for my slot. Thank you!_`;

      const whatsappUrl = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  // --- Form C: Event Catering Inquiry Submission ---
  if (formEventInquiry) {
    formEventInquiry.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("event-name").value.trim();
      const phone = document.getElementById("event-phone").value.trim();
      const type = document.getElementById("event-type").options[document.getElementById("event-type").selectedIndex].text;
      const pax = document.getElementById("event-pax").value;
      const date = document.getElementById("event-date").value;
      const budget = document.getElementById("event-budget").value ? `₹${document.getElementById("event-budget").value} per head` : "Not specified";
      const requirements = document.getElementById("event-menu-req").value.trim();

      const whatsappText = `🎉 *Bakes Behind - Catering Event Order Inquiry* 🎉
---------------------------------------------
*Organizer Details:*
• Name/Organization: ${name}
• Contact Mobile: ${phone}

*Event Specifications:*
• Celebration Type: ${type}
• Expected Guest Size: ${pax} Guests
• Proposed Date: ${date}
• Estimated Budget: ${budget}
• Menu Requirements:
${requirements}
---------------------------------------------
_Please send over a formal menu quotation based on the specifications. Thank you!_`;

      const whatsappUrl = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  // ==========================================
  // 12. TESTIMONIAL SLIDER & REVIEW FORM
  // ==========================================
  const testimonials = [
    {
      name: "Rohan Mehra",
      role: "Bandra Local",
      rating: 5,
      comment: "Bakes Behind designed our wedding cake and it was a masterpiece! Not only was the hand-molded chocolate art breathtaking, but the Belgian truffle flavour was rich and moist. Highly recommend!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Ananya Sen",
      role: "Food Blogger",
      rating: 5,
      comment: "Their laminated pastries are out of this world! The butter croissant has beautiful honeycomb layers and a deep sourdough flavour. Pair it with their flat white, and you are in French heaven.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      name: "Dr. Vikram Malhotra",
      role: "Regular Guest",
      rating: 5,
      comment: "A beautiful café with an indoor glasshouse vibe. Excellent space for early morning reading or a business meeting. The pesto chicken sandwich is fresh, crusty, and perfect.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  const testimonialSlider = document.getElementById("testimonial-slider");
  const reviewsDots = document.getElementById("reviews-dots");
  const reviewsPrev = document.getElementById("reviews-prev");
  const reviewsNext = document.getElementById("reviews-next");
  const btnShowReviewForm = document.getElementById("btn-show-review-form");
  const reviewFormWrapper = document.getElementById("review-form-wrapper");
  const btnCancelReview = document.getElementById("btn-cancel-review");
  const formUserReview = document.getElementById("form-user-review");

  let currentSlide = 0;
  let autoSlideTimer;

  function renderTestimonials() {
    if (!testimonialSlider || !reviewsDots) return;
    
    // Slider tracks
    testimonialSlider.innerHTML = testimonials.map(item => {
      const starsHTML = generateStarsHTML(item.rating);
      return `
        <div class="testimonial-slide">
          <div class="testimonial-card-wrapper glass-panel">
            <img src="${item.avatar}" alt="${item.name}" class="testimonial-avatar" loading="lazy">
            <div class="product-rating" style="margin-bottom: var(--spacing-sm); justify-content: center;">
              ${starsHTML}
            </div>
            <p class="testimonial-comment">"${item.comment}"</p>
            <h4 class="testimonial-author">${item.name}</h4>
            <span class="testimonial-role">${item.role}</span>
          </div>
        </div>
      `;
    }).join("");
    
    // Slider Dots
    reviewsDots.innerHTML = testimonials.map((_, index) => `
      <span class="slider-dot ${index === currentSlide ? "active" : ""}" data-slide="${index}"></span>
    `).join("");

    // Wire clicks to dots
    document.querySelectorAll(".slider-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const slideIndex = parseInt(dot.getAttribute("data-slide"), 10);
        goToSlide(slideIndex);
        resetAutoSlide();
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function generateStarsHTML(rating) {
    let starsStr = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        starsStr += '<i data-lucide="star" class="star-filled"></i>';
      } else {
        starsStr += '<i data-lucide="star"></i>';
      }
    }
    return starsStr;
  }

  function goToSlide(slideIndex) {
    if (!testimonialSlider) return;
    
    currentSlide = slideIndex;
    if (currentSlide >= testimonials.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = testimonials.length - 1;
    
    testimonialSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update dots
    const dots = document.querySelectorAll(".slider-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  }

  function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  // Slide navigation hooks
  if (reviewsPrev) {
    reviewsPrev.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      resetAutoSlide();
    });
  }

  if (reviewsNext) {
    reviewsNext.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      resetAutoSlide();
    });
  }

  // Review form togglers
  if (btnShowReviewForm && reviewFormWrapper) {
    btnShowReviewForm.addEventListener("click", () => {
      reviewFormWrapper.classList.toggle("active");
      if (reviewFormWrapper.classList.contains("active")) {
        reviewFormWrapper.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  if (btnCancelReview && reviewFormWrapper) {
    btnCancelReview.addEventListener("click", () => {
      reviewFormWrapper.classList.remove("active");
    });
  }

  // Handle new review submission
  if (formUserReview) {
    formUserReview.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("rev-name").value.trim();
      const role = document.getElementById("rev-designation").value.trim() || "Verified Guest";
      const rating = parseInt(document.getElementById("rev-rating").value, 10);
      const comment = document.getElementById("rev-comment").value.trim();
      const customAvatar = document.getElementById("rev-avatar").value.trim();
      
      const fallbackAvatar = `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80`;
      
      const newReview = {
        name,
        role,
        rating,
        comment,
        avatar: customAvatar || fallbackAvatar
      };
      
      testimonials.push(newReview);
      renderTestimonials();
      
      formUserReview.reset();
      if (reviewFormWrapper) reviewFormWrapper.classList.remove("active");
      
      // Navigate to the user's review and scroll reviews into focus
      setTimeout(() => {
        goToSlide(testimonials.length - 1);
        const reviewsSec = document.getElementById("reviews");
        if (reviewsSec) reviewsSec.scrollIntoView({ behavior: "smooth" });
      }, 300);
      
      resetAutoSlide();
    });
  }

  // Initialize reviews slider
  renderTestimonials();
  startAutoSlide();

  // ==========================================
  // 13. MASONRY GALLERY LIGHTBOX
  // ==========================================
  const galleryMasonry = document.getElementById("gallery-masonry");
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const galleryFilterBtns = document.querySelectorAll(".gallery-tab-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  let currentGalleryIndex = 0;
  let activeVisibleGalleryItems = [];

  // Function to compute visible gallery items (handles tabs filtering)
  function updateActiveVisibleItems() {
    activeVisibleGalleryItems = Array.from(galleryItems).filter(item => item.style.display !== "none");
  }

  // Gallery tabs filtering logic
  galleryFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      galleryFilterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filterVal = btn.getAttribute("data-gallery-filter");
      galleryItems.forEach(item => {
        const itemCat = item.getAttribute("data-gallery-cat");
        if (filterVal === "all" || itemCat === filterVal) {
          item.style.display = "block";
          item.classList.add("reveal"); // ensure scroll reveal compatibility
        } else {
          item.style.display = "none";
        }
      });
      updateActiveVisibleItems();
    });
  });

  // Open Lightbox
  function openLightbox(index) {
    if (!lightbox || activeVisibleGalleryItems.length === 0) return;
    
    currentGalleryIndex = index;
    const targetItem = activeVisibleGalleryItems[currentGalleryIndex];
    if (!targetItem) return;
    
    const imgSrc = targetItem.querySelector("img").getAttribute("src");
    const titleText = targetItem.querySelector("h4").textContent;
    const descText = targetItem.querySelector("p").textContent;
    
    if (lightboxImg) lightboxImg.setAttribute("src", imgSrc);
    if (lightboxTitle) lightboxTitle.textContent = titleText;
    if (lightboxDesc) lightboxDesc.textContent = descText;
    
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Lock screen scroll
  }

  // Close Lightbox
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "visible";
  }

  // Navigate Lightbox
  function navigateLightbox(direction) {
    let nextIndex = currentGalleryIndex + direction;
    if (nextIndex >= activeVisibleGalleryItems.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = activeVisibleGalleryItems.length - 1;
    openLightbox(nextIndex);
  }

  // Initial load calculation for active photos
  updateActiveVisibleItems();

  // Attach click listener to gallery elements
  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const itemIndex = activeVisibleGalleryItems.indexOf(item);
      if (itemIndex !== -1) {
        openLightbox(itemIndex);
      }
    });
  });

  // Lightbox control hook bindings
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => navigateLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => navigateLightbox(1));
  
  // Close on outer modal background clicks
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation support for accessibility
  window.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("active")) return;
    
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      navigateLightbox(-1);
    } else if (e.key === "ArrowRight") {
      navigateLightbox(1);
    }
  });

  // ==========================================
  // 14. FAQ ACCORDION COLLAPSE TOGGLE
  // ==========================================
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const parentItem = question.parentElement;
      const isExpanded = question.getAttribute("aria-expanded") === "true";
      
      // Close other opened questions for standard accordion behavior
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== question) {
          otherQuestion.setAttribute("aria-expanded", "false");
          const otherAnswer = otherQuestion.nextElementSibling;
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        }
      });
      
      // Toggle current question
      question.setAttribute("aria-expanded", !isExpanded);
      const answer = question.nextElementSibling;
      
      if (answer) {
        if (!isExpanded) {
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        } else {
          answer.style.maxHeight = null;
        }
      }
    });
  });

  // ==========================================
  // 15. LIVE BUSINESS HOURS STATUS INDICATOR
  // ==========================================
  const openingStatusBadge = document.getElementById("opening-status-badge");

  function updateBusinessStatus() {
    if (!openingStatusBadge) return;
    
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours + minutes / 60;
    
    // Store Opening Hours: 8:00 AM - 10:00 PM Daily (8.0 to 22.0)
    const openTime = 8.0;
    const closeTime = 22.0;
    
    const indicator = openingStatusBadge.querySelector(".status-indicator");
    const statusText = openingStatusBadge.querySelector(".status-text");
    
    if (currentTime >= openTime && currentTime < closeTime) {
      openingStatusBadge.classList.add("open");
      openingStatusBadge.classList.remove("closed");
      if (statusText) statusText.textContent = "Open Now - Closes at 10:00 PM";
    } else {
      openingStatusBadge.classList.add("closed");
      openingStatusBadge.classList.remove("open");
      
      if (hours >= 22) {
        if (statusText) statusText.textContent = "Closed Now - Opens at 8:00 AM Tomorrow";
      } else {
        if (statusText) statusText.textContent = "Closed Now - Opens at 8:00 AM Today";
      }
    }
  }

  // Update opening badge status immediately and refresh it every minute
  updateBusinessStatus();
  setInterval(updateBusinessStatus, 60000);

  // ==========================================
  // 16. CONTACT & NEWSLETTER FORM FEEDBACKS
  // ==========================================
  
  // --- Contact Form Submission ---
  if (formContactUs) {
    formContactUs.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value;
      const msg = document.getElementById("contact-msg").value.trim();
      
      // Create a local storage record (mock database storage for analytics)
      const contactLog = {
        name,
        email,
        subject,
        message: msg,
        timestamp: new Date().toISOString()
      };
      
      // Save under unique timestamps
      const key = `contact_message_${Date.now()}`;
      try {
        localStorage.setItem(key, JSON.stringify(contactLog));
      } catch (err) {
        console.error("Local storage error saving contact request:", err);
      }
      
      // Reveal success indicator alert
      if (contactSuccessAlert) {
        contactSuccessAlert.classList.add("active");
        
        // Hide it automatically after 8 seconds
        setTimeout(() => {
          contactSuccessAlert.classList.remove("active");
        }, 8000);
      }
      
      // Reset layout inputs
      formContactUs.reset();
    });
  }

  // --- Newsletter Form Submission ---
  if (formNewsletter) {
    formNewsletter.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const email = document.getElementById("news-email").value.trim();
      
      const newsletterLog = {
        email,
        subscribedAt: new Date().toISOString()
      };
      
      const key = `newsletter_subscriber_${Date.now()}`;
      try {
        localStorage.setItem(key, JSON.stringify(newsletterLog));
      } catch (err) {
        console.error("Local storage error saving newsletter subscriber:", err);
      }
      
      if (newsletterSuccessAlert) {
        newsletterSuccessAlert.classList.add("active");
        setTimeout(() => {
          newsletterSuccessAlert.classList.remove("active");
        }, 6000);
      }
      
      formNewsletter.reset();
    });
  }

  // ==========================================
  // 17. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll(".reveal, .reveal-flex");

  const revealObserverOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1 // Triggers when 10% of the element is visible
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target); // Animate only once for crisp clean feel
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => revealObserver.observe(el));
});
