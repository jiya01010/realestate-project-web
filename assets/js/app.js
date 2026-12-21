/**
 * HAVEN Luxury Real Estate — Application Controller
 * Handles interactive filters, map view, wishlist, details modal,
 * mortgage calculator, animations, and micro-interactions.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  lucide.createIcons();

  // State Management
  const state = {
    currentPurpose: "all", // "all", "buy", "rent"
    searchQuery: "",
    selectedCity: "all",
    selectedType: "all",
    selectedBeds: "all",
    selectedPriceRange: "all",
    sortBy: "featured",
    viewMode: "grid", // "grid" or "map"
    wishlist: JSON.parse(localStorage.getItem("haven_wishlist") || "[]"),
    activeProperty: null,
    leafletMap: null,
    mapMarkers: []
  };

  // Initialize Core Modules
  initNavbar();
  initMobileMenu();
  initStatsCounter();
  renderFeaturedProperties();
  renderLifestyleCards();
  renderJournalGrid();
  initCatalogFilters();
  initHeroSearch();
  initWishlist();
  initAuthModal();
  initPropertyDetailModal();

  // Initial catalog render
  applyFiltersAndRender();

  /* ==========================================================================
     1. NAVBAR & SCROLL BEHAVIOR
     ========================================================================== */
  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
      if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });

    // Nav filter clicks (Buy / Rent shortcuts)
    navLinks.forEach(link => {
      link.addEventListener("click", (e) => {
        const purpose = link.getAttribute("data-filter-purpose");
        if (purpose) {
          state.currentPurpose = purpose;
          const catalogSelect = document.getElementById("catalogPurposeSelect");
          if (catalogSelect) catalogSelect.value = purpose;
          applyFiltersAndRender();
        }
      });
    });

    // Footer city links
    document.querySelectorAll("[data-footer-city]").forEach(link => {
      link.addEventListener("click", (e) => {
        const city = link.getAttribute("data-footer-city");
        if (city) {
          state.selectedCity = city;
          const citySelect = document.getElementById("catalogCitySelect");
          if (citySelect) citySelect.value = city;
          applyFiltersAndRender();
        }
      });
    });
  }

  /* ==========================================================================
     2. MOBILE MENU DRAWER
     ========================================================================== */
  function initMobileMenu() {
    const btnOpen = document.getElementById("mobileMenuBtn");
    const btnClose = document.getElementById("closeMobileDrawer");
    const drawer = document.getElementById("mobileDrawer");
    const overlay = document.getElementById("mobileOverlay");
    const mobileLinks = document.querySelectorAll(".mobile-nav-item");
    const mobileAuth = document.getElementById("mobileAuthBtn");

    function openDrawer() {
      drawer.classList.add("active");
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("active");
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    btnOpen?.addEventListener("click", openDrawer);
    btnClose?.addEventListener("click", closeDrawer);
    overlay?.addEventListener("click", closeDrawer);

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        const purpose = link.getAttribute("data-filter-purpose");
        if (purpose) {
          state.currentPurpose = purpose;
          const catalogSelect = document.getElementById("catalogPurposeSelect");
          if (catalogSelect) catalogSelect.value = purpose;
          applyFiltersAndRender();
        }
        closeDrawer();
      });
    });

    mobileAuth?.addEventListener("click", () => {
      closeDrawer();
      openAuthModal();
    });
  }

  /* ==========================================================================
     3. STATS COUNT-UP ANIMATION
     ========================================================================== */
  function initStatsCounter() {
    const statElements = document.querySelectorAll(".stat-number");
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          statElements.forEach(el => {
            const target = parseInt(el.getAttribute("data-count"), 10);
            const suffix = el.getAttribute("data-suffix") || "";
            let current = 0;
            const duration = 2000;
            const stepTime = 30;
            const stepIncrement = Math.ceil(target / (duration / stepTime));

            const timer = setInterval(() => {
              current += stepIncrement;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.textContent = current.toLocaleString("en-IN") + suffix;
            }, stepTime);
          });
        }
      });
    }, { threshold: 0.3 });

    const statsSection = document.getElementById("stats");
    if (statsSection) observer.observe(statsSection);
  }

  /* ==========================================================================
     4. RENDER FEATURED PROPERTIES (HOMEPAGE SECTION)
     ========================================================================== */
  function renderFeaturedProperties() {
    const grid = document.getElementById("featuredPropertiesGrid");
    if (!grid) return;

    // Filter featured items
    const featured = PROPERTIES_DATA.filter(p => p.featured).slice(0, 6);

    grid.innerHTML = featured.map(prop => createPropertyCardHTML(prop)).join("");
    attachPropertyCardListeners(grid);
    lucide.createIcons();
  }

  /* ==========================================================================
     5. RENDER LIFESTYLES & JOURNAL
     ========================================================================== */
  function renderLifestyleCards() {
    const grid = document.getElementById("lifestyleCardsGrid");
    if (!grid) return;

    grid.innerHTML = LIFESTYLE_DATA.map(item => `
      <div class="lifestyle-card" data-lifestyle="${item.title}">
        <img src="${item.image}" alt="${item.title}" class="lifestyle-card-img" loading="lazy">
        <div class="lifestyle-card-overlay"></div>
        <div class="lifestyle-card-content">
          <div class="lifestyle-count">${item.count}</div>
          <h3 class="lifestyle-card-title">${item.title}</h3>
          <p class="lifestyle-card-desc">${item.description}</p>
          <div class="lifestyle-card-link">
            <span>Explore Collection</span>
            <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
          </div>
        </div>
      </div>
    `).join("");

    // Clicking lifestyle filters catalog
    grid.querySelectorAll(".lifestyle-card").forEach(card => {
      card.addEventListener("click", () => {
        const lifestyleTitle = card.getAttribute("data-lifestyle");
        const matched = LIFESTYLE_DATA.find(l => l.title === lifestyleTitle);
        if (matched) {
          state.selectedType = matched.filterType === "Investment" ? "all" : matched.filterType;
          const typeSelect = document.getElementById("catalogTypeSelect");
          if (typeSelect) typeSelect.value = state.selectedType;
          applyFiltersAndRender();

          // Smooth scroll to catalog
          document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
          showToast(`Filtered by ${matched.title}`);
        }
      });
    });

    lucide.createIcons();
  }

  function renderJournalGrid() {
    const grid = document.getElementById("journalGrid");
    if (!grid) return;

    grid.innerHTML = JOURNAL_DATA.map(post => `
      <article class="journal-card">
        <div class="journal-img-wrap">
          <img src="${post.image}" alt="${post.title}" class="journal-img" loading="lazy">
        </div>
        <div class="journal-content">
          <div class="journal-meta">
            <span>${post.category}</span>
            <span>•</span>
            <span>${post.readTime}</span>
          </div>
          <h3 class="journal-title">${post.title}</h3>
          <p class="journal-desc">${post.summary}</p>
        </div>
      </article>
    `).join("");

    lucide.createIcons();
  }

  /* ==========================================================================
     6. PROPERTY CARD TEMPLATE & LISTENERS
     ========================================================================== */
  function createPropertyCardHTML(prop) {
    const isSaved = state.wishlist.includes(prop.id);
    const displayPrice = prop.purpose === "rent" && prop.rentPriceDisplay 
      ? prop.rentPriceDisplay 
      : prop.priceDisplay;

    return `
      <div class="property-card" data-id="${prop.id}">
        <div class="property-img-box">
          <img src="${prop.images[0]}" alt="${prop.name}" class="property-img" loading="lazy">
          <div class="property-img-overlay"></div>
          
          <div class="property-badges-top">
            ${prop.exclusive ? '<span class="haven-badge haven-badge-gold">Exclusive</span>' : ''}
            <span class="haven-badge">${prop.type}</span>
          </div>

          <button class="property-wishlist-btn ${isSaved ? 'active' : ''}" data-wishlist-id="${prop.id}" title="Save to Wishlist">
            <i data-lucide="heart" style="width: 18px; height: 18px; ${isSaved ? 'fill: currentColor;' : ''}"></i>
          </button>

          <div class="property-price-tag">
            ${displayPrice}
          </div>
        </div>

        <div class="property-content">
          <div class="property-type-city">
            <span>${prop.city}, Gujarat</span>
            <span>${prop.purpose === 'rent' ? 'For Lease' : 'For Sale'}</span>
          </div>

          <h3 class="property-title">${prop.name}</h3>
          
          <div class="property-location">
            <i data-lucide="map-pin" style="width: 14px; height: 14px; color: var(--haven-gold);"></i>
            <span>${prop.locality}, ${prop.city}</span>
          </div>

          <div class="property-specs">
            <div class="spec-item">
              <span class="spec-value">${prop.bedrooms}</span>
              <span>Beds</span>
            </div>
            <div class="spec-item">
              <span class="spec-value">${prop.bathrooms}</span>
              <span>Baths</span>
            </div>
            <div class="spec-item">
              <span class="spec-value">${prop.areaSqFt.toLocaleString('en-IN')}</span>
              <span>Sq.Ft</span>
            </div>
          </div>

          <div class="property-card-footer">
            <button class="btn-card-details" data-view-details="${prop.id}">
              <span>View Details</span>
              <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>
            </button>
            <span style="font-size: 0.72rem; color: var(--haven-text-muted);">${prop.yearBuilt} Built</span>
          </div>
        </div>
      </div>
    `;
  }

  function attachPropertyCardListeners(container) {
    // View Details Button
    container.querySelectorAll("[data-view-details]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-view-details");
        openPropertyDetails(id);
      });
    });

    // Wishlist Toggle
    container.querySelectorAll("[data-wishlist-id]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-wishlist-id");
        toggleWishlist(id, btn);
      });
    });
  }

  /* ==========================================================================
     7. HERO SEARCH BAR LOGIC
     ========================================================================== */
  function initHeroSearch() {
    const heroTabs = document.querySelectorAll("[data-hero-purpose]");
    const heroForm = document.getElementById("heroSearchForm");

    heroTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        heroTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        state.currentPurpose = tab.getAttribute("data-hero-purpose");
      });
    });

    heroForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const loc = document.getElementById("heroLocationInput")?.value || "all";
      const type = document.getElementById("heroTypeSelect")?.value || "all";
      const beds = document.getElementById("heroBedroomsSelect")?.value || "all";
      const price = document.getElementById("heroPriceSelect")?.value || "all";

      state.selectedCity = loc;
      state.selectedType = type;
      state.selectedBeds = beds;
      state.selectedPriceRange = price;

      // Sync with catalog dropdowns
      const catPurpose = document.getElementById("catalogPurposeSelect");
      const catCity = document.getElementById("catalogCitySelect");
      const catType = document.getElementById("catalogTypeSelect");
      const catBed = document.getElementById("catalogBedSelect");

      if (catPurpose) catPurpose.value = state.currentPurpose;
      if (catCity) catCity.value = state.selectedCity;
      if (catType) catType.value = state.selectedType;
      if (catBed) catBed.value = state.selectedBeds;

      applyFiltersAndRender();

      // Scroll smoothly to explore catalog
      document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" });
      showToast("Filtered properties based on your search");
    });
  }

  /* ==========================================================================
     8. CATALOG FILTERS & VIEW MODES
     ========================================================================== */
  function initCatalogFilters() {
    const searchInput = document.getElementById("catalogSearchInput");
    const purposeSelect = document.getElementById("catalogPurposeSelect");
    const citySelect = document.getElementById("catalogCitySelect");
    const typeSelect = document.getElementById("catalogTypeSelect");
    const bedSelect = document.getElementById("catalogBedSelect");
    const sortSelect = document.getElementById("catalogSortSelect");
    const btnReset = document.getElementById("btnResetFilters");
    const btnResetEmpty = document.getElementById("emptyStateResetBtn");

    const btnGrid = document.getElementById("btnViewGrid");
    const btnMap = document.getElementById("btnViewMap");

    // Search query input (debounce)
    let debounceTimer;
    searchInput?.addEventListener("input", (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        state.searchQuery = e.target.value.trim().toLowerCase();
        applyFiltersAndRender();
      }, 250);
    });

    purposeSelect?.addEventListener("change", (e) => {
      state.currentPurpose = e.target.value;
      applyFiltersAndRender();
    });

    citySelect?.addEventListener("change", (e) => {
      state.selectedCity = e.target.value;
      applyFiltersAndRender();
    });

    typeSelect?.addEventListener("change", (e) => {
      state.selectedType = e.target.value;
      applyFiltersAndRender();
    });

    bedSelect?.addEventListener("change", (e) => {
      state.selectedBeds = e.target.value;
      applyFiltersAndRender();
    });

    sortSelect?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      applyFiltersAndRender();
    });

    function resetAllFilters() {
      state.currentPurpose = "all";
      state.searchQuery = "";
      state.selectedCity = "all";
      state.selectedType = "all";
      state.selectedBeds = "all";
      state.selectedPriceRange = "all";
      state.sortBy = "featured";

      if (searchInput) searchInput.value = "";
      if (purposeSelect) purposeSelect.value = "all";
      if (citySelect) citySelect.value = "all";
      if (typeSelect) typeSelect.value = "all";
      if (bedSelect) bedSelect.value = "all";
      if (sortSelect) sortSelect.value = "featured";

      applyFiltersAndRender();
      showToast("All filters have been reset");
    }

    btnReset?.addEventListener("click", resetAllFilters);
    btnResetEmpty?.addEventListener("click", resetAllFilters);

    // View Mode Toggle
    btnGrid?.addEventListener("click", () => {
      btnGrid.classList.add("active");
      btnMap?.classList.remove("active");
      state.viewMode = "grid";
      document.getElementById("catalogMapWrap")?.classList.remove("active");
      document.getElementById("catalogPropertiesGrid")?.style.removeProperty("display");
    });

    btnMap?.addEventListener("click", () => {
      btnMap.classList.add("active");
      btnGrid?.classList.remove("active");
      state.viewMode = "map";
      document.getElementById("catalogMapWrap")?.classList.add("active");
      initOrUpdateMap();
    });
  }

  /* ==========================================================================
     9. FILTER ENGINE & RENDERING
     ========================================================================== */
  function applyFiltersAndRender() {
    let results = [...PROPERTIES_DATA];

    // Filter by Purpose (Buy / Rent)
    if (state.currentPurpose !== "all") {
      results = results.filter(p => p.purpose === state.currentPurpose);
    }

    // Filter by City
    if (state.selectedCity !== "all") {
      results = results.filter(p => p.city.toLowerCase() === state.selectedCity.toLowerCase());
    }

    // Filter by Property Type
    if (state.selectedType !== "all") {
      results = results.filter(p => p.type.toLowerCase() === state.selectedType.toLowerCase());
    }

    // Filter by Bedrooms
    if (state.selectedBeds !== "all") {
      const bedCount = parseInt(state.selectedBeds, 10);
      if (bedCount === 5) {
        results = results.filter(p => p.bedrooms >= 5);
      } else {
        results = results.filter(p => p.bedrooms === bedCount);
      }
    }

    // Filter by Price Range (from Hero Search if set)
    if (state.selectedPriceRange === "under-10cr") {
      results = results.filter(p => p.price < 100000000);
    } else if (state.selectedPriceRange === "10cr-20cr") {
      results = results.filter(p => p.price >= 100000000 && p.price <= 200000000);
    } else if (state.selectedPriceRange === "above-20cr") {
      results = results.filter(p => p.price > 200000000);
    }

    // Text Search (Query across name, locality, city, tagline)
    if (state.searchQuery) {
      const q = state.searchQuery;
      results = results.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (state.sortBy === "price-asc") {
      results.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      results.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "area-desc") {
      results.sort((a, b) => b.areaSqFt - a.areaSqFt);
    } else {
      // featured
      results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    // Render results
    const grid = document.getElementById("catalogPropertiesGrid");
    const emptyState = document.getElementById("catalogEmptyState");
    const resultCountEl = document.getElementById("catalogResultCount");

    if (resultCountEl) {
      resultCountEl.textContent = results.length;
    }

    if (results.length === 0) {
      grid.innerHTML = "";
      emptyState?.classList.add("active");
    } else {
      emptyState?.classList.remove("active");
      grid.innerHTML = results.map(prop => createPropertyCardHTML(prop)).join("");
      attachPropertyCardListeners(grid);
    }

    // Update active filter pills
    updateActiveFilterPills();

    // If map is currently active, update markers
    if (state.viewMode === "map") {
      updateMapMarkers(results);
    }

    lucide.createIcons();
  }

  function updateActiveFilterPills() {
    const pillContainer = document.getElementById("catalogActiveFiltersPill");
    if (!pillContainer) return;

    const pills = [];
    if (state.currentPurpose !== "all") pills.push(`Type: ${state.currentPurpose.toUpperCase()}`);
    if (state.selectedCity !== "all") pills.push(`City: ${state.selectedCity}`);
    if (state.selectedType !== "all") pills.push(`Style: ${state.selectedType}`);
    if (state.selectedBeds !== "all") pills.push(`${state.selectedBeds}+ BHK`);
    if (state.searchQuery) pills.push(`"${state.searchQuery}"`);

    pillContainer.innerHTML = pills.map(p => `
      <span class="haven-badge" style="font-size: 0.7rem; padding: 0.2rem 0.6rem;">${p}</span>
    `).join("");
  }

  /* ==========================================================================
     10. LEAFLET MAP VIEW INTEGRATION
     ========================================================================== */
  function initOrUpdateMap() {
    const mapContainer = document.getElementById("propertiesMap");
    if (!mapContainer) return;

    if (!state.leafletMap) {
      // Centered on Gujarat / Western India
      state.leafletMap = L.map('propertiesMap').setView([21.6, 72.8], 7);

      // Luxury CartoDB Dark/Voyager style map tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors & CartoDB',
        maxZoom: 18
      }).addTo(state.leafletMap);
    }

    // Invalidate size to ensure full container rendering
    setTimeout(() => {
      state.leafletMap.invalidateSize();
      applyFiltersAndRender();
    }, 200);
  }

  function updateMapMarkers(properties) {
    if (!state.leafletMap) return;

    // Remove existing markers
    state.mapMarkers.forEach(marker => state.leafletMap.removeLayer(marker));
    state.mapMarkers = [];

    const bounds = [];

    properties.forEach(prop => {
      if (!prop.coordinates) return;

      const customIcon = L.divIcon({
        className: 'custom-gold-marker',
        html: `
          <div style="
            background: #162C27;
            border: 2px solid #B78B5C;
            color: #FAF9F6;
            font-family: 'Playfair Display', serif;
            font-size: 11px;
            font-weight: 600;
            padding: 4px 8px;
            border-radius: 4px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.4);
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 4px;
          ">
            <span style="display:inline-block; width:6px; height:6px; background:#B78B5C; border-radius:50%;"></span>
            ${prop.priceDisplay}
          </div>
        `,
        iconSize: [80, 28],
        iconAnchor: [40, 14]
      });

      const marker = L.marker([prop.coordinates.lat, prop.coordinates.lng], { icon: customIcon })
        .addTo(state.leafletMap);

      const popupContent = `
        <div class="map-popup-card">
          <img src="${prop.images[0]}" class="map-popup-img" alt="${prop.name}">
          <div class="map-popup-body">
            <div class="map-popup-price">${prop.priceDisplay}</div>
            <h4 class="map-popup-title">${prop.name}</h4>
            <div class="map-popup-loc">${prop.locality}, ${prop.city}</div>
            <button class="map-popup-btn" onclick="window.havenApp.openPropertyDetails('${prop.id}')">
              View Details
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, { className: 'haven-map-popup' });
      state.mapMarkers.push(marker);
      bounds.push([prop.coordinates.lat, prop.coordinates.lng]);
    });

    if (bounds.length > 0) {
      state.leafletMap.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
    }
  }

  /* ==========================================================================
     11. WISHLIST MANAGEMENT & DRAWER
     ========================================================================== */
  function initWishlist() {
    const trigger = document.getElementById("wishlistTrigger");
    const drawer = document.getElementById("wishlistDrawer");
    const overlay = document.getElementById("wishlistOverlay");
    const closeBtn = document.getElementById("closeWishlistDrawer");
    const inquireBtn = document.getElementById("inquireAllWishlistBtn");

    function openWishlist() {
      drawer?.classList.add("active");
      overlay?.classList.add("active");
      document.body.style.overflow = "hidden";
      renderWishlistDrawerItems();
    }

    function closeWishlist() {
      drawer?.classList.remove("active");
      overlay?.classList.remove("active");
      document.body.style.overflow = "";
    }

    trigger?.addEventListener("click", openWishlist);
    closeBtn?.addEventListener("click", closeWishlist);
    overlay?.addEventListener("click", closeWishlist);

    inquireBtn?.addEventListener("click", () => {
      closeWishlist();
      openAuthModal();
      showToast("A VIP advisor will contact you regarding your saved portfolio");
    });

    updateWishlistBadge();
  }

  function toggleWishlist(id, btnElement) {
    const index = state.wishlist.indexOf(id);
    const prop = PROPERTIES_DATA.find(p => p.id === id);

    if (index > -1) {
      state.wishlist.splice(index, 1);
      showToast(`Removed from your saved portfolio`);
    } else {
      state.wishlist.push(id);
      showToast(`Added "${prop ? prop.name : 'Estate'}" to saved portfolio`);
    }

    localStorage.setItem("haven_wishlist", JSON.stringify(state.wishlist));
    updateWishlistBadge();

    // Re-render card wishlist buttons on page
    document.querySelectorAll(`[data-wishlist-id="${id}"]`).forEach(btn => {
      if (state.wishlist.includes(id)) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    lucide.createIcons();
  }

  function updateWishlistBadge() {
    const badge = document.getElementById("wishlistCount");
    if (badge) {
      badge.textContent = state.wishlist.length;
    }
  }

  function renderWishlistDrawerItems() {
    const container = document.getElementById("wishlistItemsList");
    if (!container) return;

    if (state.wishlist.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem; color: var(--haven-text-muted);">
          <i data-lucide="heart" style="width: 44px; height: 44px; margin: 0 auto 1rem auto; stroke-width: 1.5; color: var(--haven-gold);"></i>
          <h5 style="color: var(--haven-green-deep); font-size: 1.2rem; margin-bottom: 0.4rem;">No Saved Residences Yet</h5>
          <p style="font-size: 0.85rem;">Click the heart icon on any estate card to curate your private portfolio.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    const savedProps = PROPERTIES_DATA.filter(p => state.wishlist.includes(p.id));

    container.innerHTML = savedProps.map(prop => `
      <div class="wishlist-item-card">
        <img src="${prop.images[0]}" alt="${prop.name}" class="wishlist-item-thumb">
        <div class="wishlist-item-body">
          <div class="wishlist-item-price">${prop.priceDisplay}</div>
          <h4 class="wishlist-item-title">${prop.name}</h4>
          <div style="font-size: 0.75rem; color: var(--haven-text-muted);">${prop.locality}, ${prop.city}</div>
          <button class="wishlist-remove-btn" data-remove-wishlist="${prop.id}">
            <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i>
            <span>Remove</span>
          </button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll("[data-remove-wishlist]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-remove-wishlist");
        toggleWishlist(id);
        renderWishlistDrawerItems();
      });
    });

    lucide.createIcons();
  }

  /* ==========================================================================
     12. PROPERTY DETAILS VIEW / MODAL WITH EMI & TOUR FORM
     ========================================================================== */
  function initPropertyDetailModal() {
    const modal = document.getElementById("propertyDetailModal");
    const closeBtn = document.getElementById("closeDetailModal");

    function closeModal() {
      modal?.classList.remove("active");
      document.body.style.overflow = "";
    }

    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    // Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal?.classList.contains("active")) {
        closeModal();
      }
    });
  }

  function openPropertyDetails(id) {
    const prop = PROPERTIES_DATA.find(p => p.id === id);
    if (!prop) return;

    state.activeProperty = prop;
    const modal = document.getElementById("propertyDetailModal");
    const content = document.getElementById("detailModalContent");

    if (!modal || !content) return;

    content.innerHTML = renderPropertyDetailsHTML(prop);
    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    // Setup Gallery Thumbs
    const mainImg = document.getElementById("detailMainGalleryImg");
    const thumbs = document.querySelectorAll(".detail-gallery-thumb");
    thumbs.forEach(thumb => {
      thumb.addEventListener("click", () => {
        thumbs.forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
        const src = thumb.getAttribute("data-full-src");
        if (mainImg) mainImg.src = src;
      });
    });

    // Setup EMI Calculator
    initEMICalculator(prop.price);

    // Setup Schedule Showing Form
    const tourForm = document.getElementById("scheduleTourForm");
    tourForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast(`Private showing requested for ${prop.name}! Our concierge will confirm.`);
      tourForm.reset();
    });

    lucide.createIcons();
  }

  function renderPropertyDetailsHTML(prop) {
    return `
      <!-- Gallery Viewer -->
      <div class="detail-gallery-wrap">
        <img src="${prop.images[0]}" alt="${prop.name}" class="detail-gallery-main-img" id="detailMainGalleryImg">
        <div class="detail-gallery-thumbs">
          ${prop.images.map((img, idx) => `
            <div class="detail-gallery-thumb ${idx === 0 ? 'active' : ''}" data-full-src="${img}">
              <img src="${img}" alt="Gallery ${idx + 1}">
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Detail Body Layout -->
      <div class="detail-body">
        <!-- Main Content Column -->
        <div class="detail-main-info">
          <div class="detail-header-info">
            <span class="haven-badge haven-badge-gold" style="margin-bottom: 0.6rem;">${prop.type} • ${prop.lifestyle}</span>
            <h1 class="detail-title-lg">${prop.name}</h1>
            <div class="detail-address">
              <i data-lucide="map-pin" style="width: 16px; height: 16px; color: var(--haven-gold);"></i>
              <span>${prop.address}</span>
            </div>
            <div class="detail-price-lg">${prop.priceDisplay}</div>
            <p style="font-size: 1.05rem; color: var(--haven-text-muted); font-style: italic; line-height: 1.5;">
              "${prop.tagline}"
            </p>
          </div>

          <!-- Specs Bar -->
          <div class="detail-specs-bar">
            <div class="detail-spec-unit">
              <h6>${prop.bedrooms} BHK</h6>
              <span>Bedrooms</span>
            </div>
            <div class="detail-spec-unit">
              <h6>${prop.bathrooms}</h6>
              <span>Bathrooms</span>
            </div>
            <div class="detail-spec-unit">
              <h6>${prop.areaSqFt.toLocaleString('en-IN')}</h6>
              <span>Sq.Ft Area</span>
            </div>
            <div class="detail-spec-unit">
              <h6>${prop.yearBuilt}</h6>
              <span>Year Built</span>
            </div>
          </div>

          <!-- Description -->
          <div style="margin-bottom: 2.5rem;">
            <h3 style="font-size: 1.4rem; margin-bottom: 0.8rem;">Architectural Overview</h3>
            <p style="color: var(--haven-text-muted); line-height: 1.8; font-size: 0.98rem;">
              ${prop.description}
            </p>
          </div>

          <!-- Specifications Table -->
          <div style="margin-bottom: 2.5rem;">
            <h3 style="font-size: 1.4rem; margin-bottom: 1rem;">Property Specifications</h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; background: var(--haven-ivory); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--haven-border-subtle); font-size: 0.88rem;">
              <div><strong style="color: var(--haven-green-deep);">Facing:</strong> ${prop.facing}</div>
              <div><strong style="color: var(--haven-green-deep);">Parking:</strong> ${prop.parking}</div>
              <div><strong style="color: var(--haven-green-deep);">Furnishing:</strong> ${prop.furnishing}</div>
              <div><strong style="color: var(--haven-green-deep);">RERA ID:</strong> ${prop.reraId}</div>
            </div>
          </div>

          <!-- Curated Amenities -->
          <div style="margin-bottom: 2.5rem;">
            <h3 style="font-size: 1.4rem; margin-bottom: 1rem;">Estate Amenities</h3>
            <div class="detail-amenities-grid">
              ${prop.amenities.map(amenity => `
                <div class="amenity-chip">
                  <i data-lucide="check" style="width: 16px; height: 16px;"></i>
                  <span>${amenity}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Floor Plan Overview -->
          <div style="margin-bottom: 2.5rem;">
            <h3 style="font-size: 1.4rem; margin-bottom: 0.8rem;">Layout & Flow</h3>
            <div style="padding: 1.25rem; background: var(--haven-beige-light); border-radius: var(--radius-md); border-left: 3px solid var(--haven-gold);">
              <div style="font-weight: 600; color: var(--haven-green-deep); margin-bottom: 0.3rem;">
                ${prop.floorPlan.levels} Levels Architectural Plan
              </div>
              <p style="font-size: 0.88rem; color: var(--haven-text-muted); margin-bottom: 0.5rem;">
                ${prop.floorPlan.rooms}
              </p>
              <div style="font-size: 0.82rem; color: var(--haven-gold); font-weight: 500;">
                Highlights: ${prop.floorPlan.highlights}
              </div>
            </div>
          </div>

          <!-- Interactive Mortgage / EMI Calculator -->
          <div class="calculator-box">
            <h3 style="font-size: 1.35rem; color: var(--haven-green-deep); margin-bottom: 0.3rem;">
              Mortgage & EMI Estimator
            </h3>
            <p style="font-size: 0.82rem; color: var(--haven-text-muted); margin-bottom: 1.2rem;">
              Calculate estimated monthly payments in Indian Rupees (INR)
            </p>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
              <div class="filter-select-group">
                <label>Loan Amount (₹)</label>
                <input type="number" id="calcPrincipal" value="${Math.round(prop.price * 0.8)}" step="500000" style="padding: 0.6rem; border: 1px solid var(--haven-border-subtle); border-radius: 4px; font-weight: 600;">
              </div>
              <div class="filter-select-group">
                <label>Interest Rate (% p.a.)</label>
                <input type="number" id="calcRate" value="8.5" step="0.1" style="padding: 0.6rem; border: 1px solid var(--haven-border-subtle); border-radius: 4px; font-weight: 600;">
              </div>
              <div class="filter-select-group">
                <label>Tenure (Years)</label>
                <input type="number" id="calcTenure" value="20" min="1" max="30" style="padding: 0.6rem; border: 1px solid var(--haven-border-subtle); border-radius: 4px; font-weight: 600;">
              </div>
            </div>

            <div class="calc-result">
              <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.85;">
                Estimated Monthly EMI
              </div>
              <div class="calc-result-number" id="calcResultDisplay">₹0 / month</div>
              <div style="font-size: 0.75rem; opacity: 0.7; margin-top: 0.2rem;">
                Based on 20% standard equity contribution
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar Column (Advisor & Showing Booking) -->
        <div>
          <div class="detail-sidebar-card">
            <div class="sidebar-agent-info">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Senior Private Advisor" class="sidebar-agent-avatar">
              <div>
                <h5 style="color: var(--haven-white); font-size: 1.1rem; margin-bottom: 0.2rem;">Aarav Singhania</h5>
                <div style="font-size: 0.75rem; color: var(--haven-gold); letter-spacing: 0.08em; text-transform: uppercase;">
                  Senior Architectural Partner
                </div>
                <div style="font-size: 0.78rem; color: var(--haven-text-light-muted); margin-top: 0.2rem;">
                  Gujarat & Mumbai Territory
                </div>
              </div>
            </div>

            <h4 style="font-size: 1.25rem; color: var(--haven-white); margin-bottom: 0.5rem;">
              Schedule a Private Showing
            </h4>
            <p style="font-size: 0.8rem; color: var(--haven-text-light-muted); margin-bottom: 1.2rem;">
              Tailored discrete walkthrough with architectural documentation.
            </p>

            <form id="scheduleTourForm" class="sidebar-form">
              <div>
                <input type="text" placeholder="Your Full Name" required>
              </div>
              <div>
                <input type="tel" placeholder="Phone Number (+91...)" required>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                <input type="date" required style="color-scheme: dark;">
                <select>
                  <option value="morning">Morning (10 AM)</option>
                  <option value="afternoon">Afternoon (2 PM)</option>
                  <option value="twilight">Twilight / Golden Hour (5 PM)</option>
                </select>
              </div>
              <div>
                <select>
                  <option value="in-person">In-Person VIP Tour</option>
                  <option value="virtual">Architect-Guided 3D Stream</option>
                </select>
              </div>
              <div>
                <textarea rows="3" placeholder="Special requirements or confidentiality notes..."></textarea>
              </div>
              <button type="submit" class="btn-primary" style="width: 100%; justify-content: center;">
                <i data-lucide="calendar" style="width: 16px; height: 16px;"></i>
                <span>Confirm Showing Request</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     13. EMI CALCULATOR MATH (INR FORMULA)
     ========================================================================== */
  function initEMICalculator(defaultPrice) {
    const principalInput = document.getElementById("calcPrincipal");
    const rateInput = document.getElementById("calcRate");
    const tenureInput = document.getElementById("calcTenure");
    const resultDisplay = document.getElementById("calcResultDisplay");

    function calculate() {
      const P = parseFloat(principalInput?.value || 0);
      const annualRate = parseFloat(rateInput?.value || 0);
      const tenureYears = parseFloat(tenureInput?.value || 0);

      if (P <= 0 || annualRate <= 0 || tenureYears <= 0) {
        if (resultDisplay) resultDisplay.textContent = "₹0 / month";
        return;
      }

      const r = annualRate / (12 * 100); // monthly interest rate
      const n = tenureYears * 12; // total number of months

      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

      if (resultDisplay && !isNaN(emi) && isFinite(emi)) {
        resultDisplay.textContent = `₹${Math.round(emi).toLocaleString('en-IN')} / month`;
      }
    }

    principalInput?.addEventListener("input", calculate);
    rateInput?.addEventListener("input", calculate);
    tenureInput?.addEventListener("input", calculate);

    calculate();
  }

  /* ==========================================================================
     14. AUTH MODAL (LOGIN / SIGN UP)
     ========================================================================== */
  function initAuthModal() {
    const modal = document.getElementById("authModal");
    const trigger = document.getElementById("authModalTrigger");
    const closeBtn = document.getElementById("closeAuthModal");
    const tabLogin = document.getElementById("tabLoginBtn");
    const tabRegister = document.getElementById("tabRegisterBtn");
    const extraFields = document.getElementById("registerExtraFields");
    const submitBtn = document.getElementById("authSubmitBtn");
    const authForm = document.getElementById("authForm");

    function openModal() {
      modal?.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal?.classList.remove("active");
      document.body.style.overflow = "";
    }

    trigger?.addEventListener("click", openModal);
    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    tabLogin?.addEventListener("click", () => {
      tabLogin.classList.add("active");
      tabRegister?.classList.remove("active");
      if (extraFields) extraFields.style.display = "none";
      if (submitBtn) submitBtn.innerHTML = "<span>Sign In to HAVEN</span>";
    });

    tabRegister?.addEventListener("click", () => {
      tabRegister.classList.add("active");
      tabLogin?.classList.remove("active");
      if (extraFields) extraFields.style.display = "flex";
      if (submitBtn) submitBtn.innerHTML = "<span>Create Private Account</span>";
    });

    authForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      closeModal();
      showToast("Welcome to HAVEN Client Sanctum");
    });

    window.openAuthModal = openModal;
  }

  /* ==========================================================================
     15. TOAST NOTIFICATIONS
     ========================================================================== */
  function showToast(message) {
    const toast = document.getElementById("havenToast");
    const msgEl = document.getElementById("toastMessage");
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  // Global helper on window for popup onclick triggers
  window.havenApp = {
    openPropertyDetails
  };
});
