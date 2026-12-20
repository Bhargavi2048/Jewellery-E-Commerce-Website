/* ==========================================================================
   Violette — Catalog, Filtering, Product Modal, Cart, Buy, Likes & Motion
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  /* ------------------------------------------------------------------------
     Curated Atelier Catalog (10 Real Studio-Photographed Creations)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'serenite-solitaire',
      name: 'Sérénité Solitaire',
      category: 'rings',
      categoryLabel: 'Rings',
      edition: 'Edition No. 01',
      badge: 'New',
      price: 2450,
      priceFormatted: '€2,450',
      image: 'images/ring-serenite.jpg',
      shortSpecs: '18k Rose Gold · Lavender Amethyst',
      colour: 'Lavender Violet & Warm Rose',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Natural Lavender Amethyst',
      cutCarat: 'Oval Brilliant · 2.40 ct',
      clarityOrigin: 'Loupe-Clean VVS · Ethical Artisanal',
      description:
        'An architectural four-claw solitaire sculpted in warm 18k rose gold, cradling a luminous oval-cut lavender amethyst that shifts softly from mist to violet in morning light.',
      variantLabel: 'Select Ring Size (EU)',
      variants: ['50', '52', '54', '56'],
    },
    {
      id: 'vesper-signet',
      name: 'Vesper Cushion Signet',
      category: 'rings',
      categoryLabel: 'Rings',
      edition: 'Edition No. 02',
      badge: 'Bestseller',
      price: 2920,
      priceFormatted: '€2,920',
      image: 'images/ring-vesper.jpg',
      shortSpecs: '18k Rose Gold · Aubergine Spinel',
      colour: 'Deep Aubergine & Satin Rose',
      metal: 'Recycled 18k Rose Gold (Satin Finish)',
      gemstone: 'Natural Aubergine Spinel',
      cutCarat: 'Cushion Mixed Cut · 3.10 ct',
      clarityOrigin: 'Eye-Clean IF · Traceable Heritage',
      description:
        'A quietly authoritative signet featuring a hand-brushed rose-gold bezel and a velvety plum-aubergine spinel with crisp interior pavilion reflections.',
      variantLabel: 'Select Ring Size (EU)',
      variants: ['50', '52', '54', '56', '58'],
    },
    {
      id: 'clemence-cocktail',
      name: 'Clémence Emerald Ring',
      category: 'rings',
      categoryLabel: 'Rings',
      edition: 'Edition No. 03',
      badge: 'New',
      price: 3650,
      priceFormatted: '€3,650',
      image: 'images/ring-clemence.jpg',
      shortSpecs: '18k Rose Gold · Amethyst & Baguette Diamonds',
      colour: 'Pale Lilac, White Diamond & Rose',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Lilac Amethyst & D–F Baguette Diamonds',
      cutCarat: 'Emerald Step Cut · 2.85 ct + 0.42 ctw',
      clarityOrigin: 'VVS1 Clarity · GIA Certified Side Stones',
      description:
        'Hall-of-mirrors emerald-cut lilac amethyst framed by two tapered baguette white diamonds on a knife-slender 18k rose-gold shank.',
      variantLabel: 'Select Ring Size (EU)',
      variants: ['48', '50', '52', '54', '56'],
    },
    {
      id: 'lumiere-pendant',
      name: 'Lumière Pear Drop',
      category: 'pendants',
      categoryLabel: 'Pendants',
      edition: 'Edition No. 04',
      badge: 'Bestseller',
      price: 3180,
      priceFormatted: '€3,180',
      image: 'images/pendant-lumiere.jpg',
      shortSpecs: '18k Rose Gold · Royal Amethyst & Pearl',
      colour: 'Royal Violet, Pearl & Rose Gold',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Royal Amethyst, Pavé Diamond & Akoya Pearl',
      cutCarat: 'Pear Brilliant · 3.40 ct',
      clarityOrigin: 'VVS1 · Place Vendôme Set',
      description:
        'Our signature pear-cut royal amethyst suspended from a micro-pavé diamond bail and finished with an articulated luminous white Akoya pearl droplet.',
      variantLabel: 'Select Chain Length',
      variants: ['40 cm', '42 cm', '45 cm'],
    },
    {
      id: 'fleur-collar',
      name: 'Fleur de Nuit Collar',
      category: 'pendants',
      categoryLabel: 'Pendants',
      edition: 'Edition No. 05',
      badge: 'New',
      price: 5400,
      priceFormatted: '€5,400',
      image: 'images/pendant-fleur.jpg',
      shortSpecs: '18k Rose Gold · Graduated Amethyst',
      colour: 'Ombré Lavender to Deep Violet',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Five Graduated Natural Amethysts',
      cutCarat: 'Oval & Pear Suite · 6.20 ctw',
      clarityOrigin: 'Loupe-Clean VVS · Matched Suite',
      description:
        'Five colour-graded amethysts arranged in a gentle collarbone arc, transitioning from translucent dawn lilac to midnight aubergine.',
      variantLabel: 'Select Collar Fit',
      variants: ['38 cm', '40 cm', '42 cm'],
    },
    {
      id: 'croissant-medallion',
      name: 'Croissant Halo Medallion',
      category: 'pendants',
      categoryLabel: 'Pendants',
      edition: 'Edition No. 06',
      badge: 'Bestseller',
      price: 2840,
      priceFormatted: '€2,840',
      image: 'images/pendant-croissant.jpg',
      shortSpecs: '18k Rose Gold · Lavender Quartz & Diamond',
      colour: 'Mist Lilac & Champagne Rose',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Lavender Quartz & D–F Pavé Halo',
      cutCarat: 'Cushion Cut · 2.15 ct + 0.36 ctw',
      clarityOrigin: 'VVS1 · Hand-Set Micro-Pavé',
      description:
        'A celestial crescent halo studded with twenty-four brilliant diamonds cradling a soft cushion-cut lavender quartz talisman.',
      variantLabel: 'Select Chain Length',
      variants: ['40 cm', '45 cm', '50 cm'],
    },
    {
      id: 'etoile-huggies',
      name: 'Étoile Huggie Drops',
      category: 'earrings',
      categoryLabel: 'Earrings',
      edition: 'Edition No. 07',
      badge: 'New',
      price: 1890,
      priceFormatted: '€1,890',
      image: 'images/earrings-etoile.jpg',
      shortSpecs: '18k Rose Gold · Lilac Sapphire & Diamond',
      colour: 'Soft Lilac Sapphire & Rose Gold',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Ceylon Lilac Sapphire & Pavé Diamonds',
      cutCarat: 'Matched Pear Pair · 2.10 ctw',
      clarityOrigin: 'Eye-Clean VVS · Detachable Charms',
      description:
        'Convertible diamond-lined huggie hoops with removable pear-cut lilac sapphire drops—wear as refined daily hoops or luminous evening drops.',
      variantLabel: 'Select Wearing Style',
      variants: ['Standard Pair', 'With Extra Pearl Charms'],
    },
    {
      id: 'celeste-linear-drops',
      name: 'Céleste Linear Drops',
      category: 'earrings',
      categoryLabel: 'Earrings',
      edition: 'Edition No. 08',
      badge: 'Bestseller',
      price: 2680,
      priceFormatted: '€2,680',
      image: 'images/earrings-celeste.jpg',
      shortSpecs: '18k Rose Gold · Marquise Diamond & Amethyst',
      colour: 'Violet Amethyst & White Diamond',
      metal: 'Recycled 18k Rose Gold',
      gemstone: 'Royal Amethyst & Marquise Diamonds',
      cutCarat: 'Marquise & Pear · 2.90 ctw',
      clarityOrigin: 'VVS1 · Articulated Post',
      description:
        'Elongated marquise-cut diamond studs linked cleanly to suspended violet amethyst droplets that catch light with every turn.',
      variantLabel: 'Select Backing',
      variants: ['Alpa Locking Post', 'Classic Butterfly Post'],
    },
    {
      id: 'aurore-bangle',
      name: 'Aurore Bypass Bangle',
      category: 'bangles',
      categoryLabel: 'Bangles',
      edition: 'Edition No. 09',
      badge: 'Bestseller',
      price: 4600,
      priceFormatted: '€4,600',
      image: 'images/bangle-aurore.jpg',
      shortSpecs: '18k Rose Gold · Amethyst & Akoya Pearl',
      colour: 'Pearl White, Violet & Rose Gold',
      metal: 'Solid 18k Rose Gold (Knife-Edge)',
      gemstone: 'Royal Amethyst & Japanese Akoya Pearl',
      cutCarat: 'Bezel Pear 1.25 ct · 8.5 mm Pearl',
      clarityOrigin: 'AAA Pearl Luster · Paris Forged',
      description:
        'A sculptural knife-edge rose-gold cuff poised between an iridescent Akoya pearl and a bezel-set violet amethyst.',
      variantLabel: 'Select Wrist Fit',
      variants: ['Small (15 cm)', 'Medium (16.5 cm)', 'Large (18 cm)'],
    },
    {
      id: 'vendome-baguette-bangle',
      name: 'Vendôme Baguette Bangle',
      category: 'bangles',
      categoryLabel: 'Bangles',
      edition: 'Edition No. 10',
      badge: 'New',
      price: 4950,
      priceFormatted: '€4,950',
      image: 'images/bangle-vendome.jpg',
      shortSpecs: '18k Rose Gold · Baguette Lilac Sapphires',
      colour: 'Lavender Sapphire & Diamond Rose',
      metal: 'Solid 18k Rose Gold (Concealed Hinge)',
      gemstone: 'Lavender Sapphires & D–F Baguette Diamonds',
      cutCarat: 'Step Baguette Suite · 3.30 ctw',
      clarityOrigin: 'VVS1 · Precision Channel Setting',
      description:
        'Architectural oval bangle channel-set with alternating step-cut pale lavender sapphires and crisp white baguette diamonds.',
      variantLabel: 'Select Wrist Fit',
      variants: ['Small (15 cm)', 'Medium (16.5 cm)', 'Large (18 cm)'],
    },
  ];

  /* ------------------------------------------------------------------------
     State (Likes & Cart persisted safely in localStorage when available)
     ------------------------------------------------------------------------ */
  const readStorage = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeStorage = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  let activeFilter = 'all';
  let likedIds = new Set(readStorage('violette_likes', []));
  let cart = readStorage('violette_cart', []); // [{ id, variant, qty }]
  let activeModalProductId = null;
  let activeModalVariant = null;
  let bagViewMode = 'cart'; // 'cart' | 'checkout' | 'confirmed'
  let lastOrderSummary = null;

  const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

  const persistLikes = () => writeStorage('violette_likes', Array.from(likedIds));
  const persistCart = () => writeStorage('violette_cart', cart);

  const formatEuro = (amount) => `€${amount.toLocaleString('en-US')}`;

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const productGrid = document.getElementById('productGrid');
  const collectionSubtitle = document.getElementById('collectionSubtitle');
  const filterPills = Array.from(document.querySelectorAll('[data-filter]'));
  const categoryCards = Array.from(document.querySelectorAll('[data-category-trigger]'));
  const likedTabCount = document.getElementById('likedTabCount');
  const likesCountBadge = document.getElementById('likesCountBadge');
  const bagCountBadge = document.getElementById('bagCountBadge');

  const productModal = document.getElementById('productModal');
  const modalImage = document.getElementById('modalImage');
  const modalBadge = document.getElementById('modalBadge');
  const modalCategoryLabel = document.getElementById('modalCategoryLabel');
  const modalProductTitle = document.getElementById('modalProductTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDescription = document.getElementById('modalDescription');
  const modalSpecGrid = document.getElementById('modalSpecGrid');
  const modalVariantLabel = document.getElementById('modalVariantLabel');
  const modalVariantOptions = document.getElementById('modalVariantOptions');
  const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
  const modalBuyNowBtn = document.getElementById('modalBuyNowBtn');
  const modalLikeBtn = document.getElementById('modalLikeBtn');
  const modalLikeText = document.getElementById('modalLikeText');
  const modalFeedback = document.getElementById('modalFeedback');
  const modalViewButtons = Array.from(document.querySelectorAll('[data-modal-view]'));

  const likesDialog = document.getElementById('likesDialog');
  const likesDialogBody = document.getElementById('likesDialogBody');
  const bagDialog = document.getElementById('bagDialog');
  const bagDialogBody = document.getElementById('bagDialogBody');
  const cursorLayer = document.getElementById('cursorLayer');
  let isCursorActive = false;

  const promoteCursorToTopLayer = () => {
    if (!cursorLayer || !isCursorActive) return;
    if (typeof cursorLayer.showPopover === 'function') {
      try {
        if (cursorLayer.matches(':popover-open')) {
          cursorLayer.hidePopover();
        }
        cursorLayer.showPopover();
        document.body.classList.add('cursor-in-top-layer');
      } catch {
        document.body.classList.remove('cursor-in-top-layer');
      }
    }
  };

  const showTopDialog = (dlg) => {
    if (!(dlg instanceof HTMLDialogElement)) return;
    if (!dlg.open) dlg.showModal();
    promoteCursorToTopLayer();
  };

  /* ------------------------------------------------------------------------
     Badge & Counter Synchronization
     ------------------------------------------------------------------------ */
  const syncCounts = () => {
    const likesTotal = likedIds.size;
    const bagTotal = cart.reduce((sum, item) => sum + item.qty, 0);

    if (likedTabCount) likedTabCount.textContent = `(${likesTotal})`;

    if (likesCountBadge) {
      likesCountBadge.textContent = String(likesTotal);
      likesCountBadge.hidden = likesTotal === 0;
    }

    if (bagCountBadge) {
      bagCountBadge.textContent = String(bagTotal);
      bagCountBadge.hidden = bagTotal === 0;
    }
  };

  /* ------------------------------------------------------------------------
     Cart & Likes Mutations
     ------------------------------------------------------------------------ */
  const toggleLike = (productId) => {
    if (likedIds.has(productId)) {
      likedIds.delete(productId);
    } else {
      likedIds.add(productId);
    }
    persistLikes();
    syncCounts();

    // Update visible card heart buttons
    document.querySelectorAll(`.card-like-btn[data-like-id="${productId}"]`).forEach((btn) => {
      const liked = likedIds.has(productId);
      btn.classList.toggle('is-liked', liked);
      btn.setAttribute('aria-pressed', String(liked));
    });

    if (activeFilter === 'liked') {
      renderProductGrid();
    }

    if (activeModalProductId === productId) {
      syncModalLikeState();
    }
  };

  const addToCart = (productId, variant) => {
    const product = getProductById(productId);
    if (!product) return;
    const chosenVariant = variant || product.variants[0];

    const existing = cart.find(
      (item) => item.id === productId && item.variant === chosenVariant
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, variant: chosenVariant, qty: 1 });
    }
    persistCart();
    syncCounts();
  };

  /* ------------------------------------------------------------------------
     Render Product Grid (Category Filtered + Real Photos + Like & Inspect)
     ------------------------------------------------------------------------ */
  const getFilteredProducts = () => {
    if (activeFilter === 'all') return PRODUCTS;
    if (activeFilter === 'liked') return PRODUCTS.filter((p) => likedIds.has(p.id));
    return PRODUCTS.filter((p) => p.category === activeFilter);
  };

  const updateCollectionLabels = (count) => {
    const labels = {
      all: `The Atelier Edit · ${count} Creations`,
      rings: `Rings Collection · ${count} Creations`,
      pendants: `Pendants Collection · ${count} Creations`,
      earrings: `Earrings Collection · ${count} Creations`,
      bangles: `Bangles Collection · ${count} Creations`,
      liked: `Saved Likes · ${count} ${count === 1 ? 'Creation' : 'Creations'}`,
    };
    if (collectionSubtitle) {
      collectionSubtitle.textContent = labels[activeFilter] || labels.all;
    }

    filterPills.forEach((pill) => {
      const isActive = pill.dataset.filter === activeFilter;
      pill.classList.toggle('is-active', isActive);
      pill.setAttribute('aria-selected', String(isActive));
    });

    categoryCards.forEach((card) => {
      card.classList.toggle('is-active', card.dataset.categoryTrigger === activeFilter);
    });
  };

  const renderProductGrid = () => {
    if (!productGrid) return;
    const items = getFilteredProducts();
    updateCollectionLabels(items.length);
    productGrid.innerHTML = '';

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'product-empty-state';
      empty.innerHTML = `
        <h3 class="product-empty-state__title">No Saved Likes Yet</h3>
        <p class="product-empty-state__text">Tap the heart on any creation to curate your personal edit.</p>
        <button type="button" class="btn btn--outline" id="resetFilterBtn"><span>View All Creations</span></button>
      `;
      productGrid.appendChild(empty);
      document.getElementById('resetFilterBtn')?.addEventListener('click', () => setCategoryFilter('all', false));
      return;
    }

    items.forEach((product, idx) => {
      const isLiked = likedIds.has(product.id);
      const card = document.createElement('article');
      card.className = 'product-card reveal is-visible';
      card.style.setProperty('--reveal-delay', `${(idx % 3) * 0.08}s`);
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${product.name}, ${product.priceFormatted}. Click for full details.`);

      const badgeClass =
        product.badge === 'Bestseller'
          ? 'product-badge product-badge--bestseller'
          : 'product-badge';

      card.innerHTML = `
        <div class="product-media">
          <span class="${badgeClass}">${product.badge}</span>
          <button
            type="button"
            class="card-like-btn ${isLiked ? 'is-liked' : ''}"
            data-like-id="${product.id}"
            aria-label="Save ${product.name} to likes"
            aria-pressed="${isLiked}"
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 17.2C10 17.2 3 12.6 3 7.6C3 5.2 4.9 3.4 7.1 3.4C8.4 3.4 9.5 4.1 10 5.1C10.5 4.1 11.6 3.4 12.9 3.4C15.1 3.4 17 5.2 17 7.6C17 12.6 10 17.2 10 17.2Z"
                stroke="currentColor"
                stroke-width="1.35"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <div class="product-stage">
            <img class="product-img product-img--primary" src="${product.image}" alt="${product.name} — ${product.shortSpecs}" loading="lazy" />
            <img class="product-img product-img--secondary" src="${product.image}" alt="" aria-hidden="true" loading="lazy" />
          </div>
          <span class="product-inspect-pill">View Details</span>
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-specs">${product.shortSpecs}</p>
          <div class="product-price-row">
            <p class="product-price">${product.priceFormatted}</p>
            <span class="product-colour-tag">${product.categoryLabel}</span>
          </div>
        </div>
      `;

      const likeBtn = card.querySelector('.card-like-btn');
      likeBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLike(product.id);
      });

      card.addEventListener('click', () => openProductModal(product.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (document.activeElement === likeBtn) return;
          e.preventDefault();
          openProductModal(product.id);
        }
      });

      productGrid.appendChild(card);
    });
  };

  const setCategoryFilter = (category, scrollToGrid = true) => {
    activeFilter = category;

    const performUpdate = () => renderProductGrid();
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
      document.startViewTransition(performUpdate);
    } else {
      performUpdate();
    }

    if (scrollToGrid) {
      document.getElementById('bestsellers')?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  /* ------------------------------------------------------------------------
     Product Detail Modal (Cost, Colour, Specs, Size, Cart, Buy, Likes)
     ------------------------------------------------------------------------ */
  const syncModalLikeState = () => {
    if (!activeModalProductId || !modalLikeBtn || !modalLikeText) return;
    const liked = likedIds.has(activeModalProductId);
    modalLikeBtn.classList.toggle('is-liked', liked);
    modalLikeBtn.setAttribute('aria-pressed', String(liked));
    modalLikeText.textContent = liked ? 'Liked' : 'Add to Likes';
  };

  const openProductModal = (productId) => {
    const product = getProductById(productId);
    if (!product || !(productModal instanceof HTMLDialogElement)) return;

    activeModalProductId = product.id;
    activeModalVariant = product.variants[0];

    if (modalImage) {
      modalImage.src = product.image;
      modalImage.alt = `${product.name} studio photograph`;
      modalImage.classList.remove('is-macro');
    }

    modalViewButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.modalView === 'studio');
    });

    if (modalBadge) {
      modalBadge.textContent = product.badge;
      modalBadge.className =
        product.badge === 'Bestseller'
          ? 'product-badge product-badge--bestseller'
          : 'product-badge';
    }
    if (modalCategoryLabel) modalCategoryLabel.textContent = `${product.categoryLabel} · ${product.edition}`;
    if (modalProductTitle) modalProductTitle.textContent = product.name;
    if (modalPrice) modalPrice.textContent = product.priceFormatted;
    if (modalDescription) modalDescription.textContent = product.description;
    if (modalFeedback) modalFeedback.textContent = '';

    if (modalSpecGrid) {
      const specs = [
        ['Cost', product.priceFormatted],
        ['Colour', product.colour],
        ['Metal', product.metal],
        ['Gemstone', product.gemstone],
        ['Cut & Carat', product.cutCarat],
        ['Clarity & Origin', product.clarityOrigin],
      ];
      modalSpecGrid.innerHTML = specs
        .map(
          ([label, val]) => `
            <div class="spec-item">
              <dt>${label}</dt>
              <dd>${val}</dd>
            </div>`
        )
        .join('');
    }

    const modalPassport = document.getElementById('modalPassport');
    const modalPassportGrid = document.getElementById('modalPassportGrid');
    if (modalPassport) modalPassport.open = false;
    if (modalPassportGrid) {
      const certNum = `VLT-2026-${product.edition.replace(/\D/g, '').padStart(2, '0')}A`;
      modalPassportGrid.innerHTML = `
        <div class="spec-item"><dt>Assay Hallmark</dt><dd>750 Au · Recycled 18k</dd></div>
        <div class="spec-item"><dt>Master Setter</dt><dd>Atelier Vendôme · J. Moreau</dd></div>
        <div class="spec-item"><dt>Provenance</dt><dd>${product.clarityOrigin}</dd></div>
        <div class="spec-item"><dt>Certificate ID</dt><dd>${certNum}</dd></div>
      `;
    }

    const modalImageFrame = document.getElementById('modalImageFrame');
    if (modalImageFrame) modalImageFrame.dataset.undertone = 'lilac';
    document.querySelectorAll('.undertone-swatch').forEach((s) => {
      s.classList.toggle('is-active', s.dataset.undertone === 'lilac');
    });

    const pairingGrid = document.getElementById('modalPairingGrid');
    if (pairingGrid) {
      const companions = PRODUCTS.filter((p) => p.category !== product.category).slice(0, 2);
      pairingGrid.innerHTML = '';
      companions.forEach((comp) => {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'pairing-card';
        pBtn.innerHTML = `
          <img class="pairing-card__img" src="${comp.image}" alt="${comp.name}" />
          <span>
            <span class="pairing-card__name">${comp.name}</span>
            <span class="pairing-card__price">${comp.priceFormatted}</span>
          </span>
        `;
        pBtn.addEventListener('click', () => openProductModal(comp.id));
        pairingGrid.appendChild(pBtn);
      });
    }

    if (modalVariantLabel) modalVariantLabel.textContent = product.variantLabel;
    if (modalVariantOptions) {
      modalVariantOptions.innerHTML = '';
      product.variants.forEach((variant, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `variant-chip ${i === 0 ? 'is-active' : ''}`;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(i === 0));
        btn.textContent = variant;
        btn.addEventListener('click', () => {
          activeModalVariant = variant;
          modalVariantOptions.querySelectorAll('.variant-chip').forEach((c) => {
            const selected = c === btn;
            c.classList.toggle('is-active', selected);
            c.setAttribute('aria-checked', String(selected));
          });
        });
        modalVariantOptions.appendChild(btn);
      });
    }

    syncModalLikeState();
    showTopDialog(productModal);
  };

  modalViewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isMacro = btn.dataset.modalView === 'macro';
      modalImage?.classList.toggle('is-macro', isMacro);
      modalViewButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  document.querySelectorAll('.undertone-swatch').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const tone = swatch.dataset.undertone || 'lilac';
      const frame = document.getElementById('modalImageFrame');
      if (frame) frame.dataset.undertone = tone;
      document.querySelectorAll('.undertone-swatch').forEach((s) => {
        s.classList.toggle('is-active', s === swatch);
      });
    });
  });

  modalAddToCartBtn?.addEventListener('click', () => {
    if (!activeModalProductId) return;
    addToCart(activeModalProductId, activeModalVariant);
    const product = getProductById(activeModalProductId);
    if (modalFeedback && product) {
      modalFeedback.innerHTML = `Added <strong>${product.name}</strong> (${activeModalVariant}) to your bag. <button type="button" id="inlineOpenBagBtn">View Bag</button>`;
      document.getElementById('inlineOpenBagBtn')?.addEventListener('click', () => {
        productModal?.close();
        openBagDialog('cart');
      });
    }
  });

  modalBuyNowBtn?.addEventListener('click', () => {
    if (!activeModalProductId) return;
    addToCart(activeModalProductId, activeModalVariant);
    productModal?.close();
    openBagDialog('checkout');
  });

  modalLikeBtn?.addEventListener('click', () => {
    if (!activeModalProductId) return;
    toggleLike(activeModalProductId);
  });

  /* ------------------------------------------------------------------------
     Likes Dialog
     ------------------------------------------------------------------------ */
  const renderLikesDialog = () => {
    if (!likesDialogBody) return;
    const likedProducts = PRODUCTS.filter((p) => likedIds.has(p.id));
    likesDialogBody.innerHTML = '';

    if (!likedProducts.length) {
      likesDialogBody.innerHTML = `
        <p class="atelier-dialog__empty">
          You have not saved any pieces yet. Tap the heart icon on any creation to keep it here.
        </p>
      `;
      return;
    }

    likedProducts.forEach((product) => {
      const row = document.createElement('div');
      row.className = 'drawer-item';
      row.innerHTML = `
        <img class="drawer-item__img" src="${product.image}" alt="${product.name}" />
        <div class="drawer-item__info">
          <h3 class="drawer-item__title">${product.name}</h3>
          <p class="drawer-item__meta">${product.colour}</p>
          <p class="drawer-item__price">${product.priceFormatted}</p>
        </div>
        <div class="drawer-item__controls">
          <button type="button" class="btn btn--primary btn--sm" data-like-move="${product.id}">
            <span>Add to Cart</span>
          </button>
          <button type="button" class="text-action-btn" data-like-inspect="${product.id}">Details</button>
          <button type="button" class="text-action-btn" data-like-remove="${product.id}">Remove</button>
        </div>
      `;

      row.querySelector('[data-like-move]')?.addEventListener('click', () => {
        addToCart(product.id, product.variants[0]);
        likesDialog?.close();
        openBagDialog('cart');
      });

      row.querySelector('[data-like-inspect]')?.addEventListener('click', () => {
        likesDialog?.close();
        openProductModal(product.id);
      });

      row.querySelector('[data-like-remove]')?.addEventListener('click', () => {
        toggleLike(product.id);
        renderLikesDialog();
      });

      likesDialogBody.appendChild(row);
    });
  };

  /* ------------------------------------------------------------------------
     Shopping Bag & Buy Now Checkout Dialog
     ------------------------------------------------------------------------ */
  const getCartSubtotal = () =>
    cart.reduce((sum, item) => {
      const p = getProductById(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

  const renderBagDialog = () => {
    if (!bagDialogBody) return;
    bagDialogBody.innerHTML = '';

    if (bagViewMode === 'confirmed' && lastOrderSummary) {
      bagDialogBody.innerHTML = `
        <div class="checkout-confirm-box">
          <p class="label-tracked">Private Acquisition Confirmed</p>
          <h3 class="drawer-item__title">Merci, ${lastOrderSummary.recipient}</h3>
          <p class="atelier-dialog__empty">
            Order reference <strong>${lastOrderSummary.ref}</strong> for
            <strong>${lastOrderSummary.count} ${lastOrderSummary.count === 1 ? 'creation' : 'creations'}</strong>
            (${formatEuro(lastOrderSummary.total)}) has been reserved with complimentary insured courier delivery.
          </p>
          <p class="drawer-item__meta">Confirmation dispatched to ${lastOrderSummary.email}.</p>
        </div>
        <div style="margin-top: 16px;">
          <button type="button" class="btn btn--outline" id="closeAfterOrderBtn"><span>Continue Exploring</span></button>
        </div>
      `;
      document.getElementById('closeAfterOrderBtn')?.addEventListener('click', () => {
        bagViewMode = 'cart';
        bagDialog?.close();
      });
      return;
    }

    if (!cart.length) {
      bagDialogBody.innerHTML = `
        <p class="atelier-dialog__empty">
          Your atelier shopping bag is currently empty. Select any creation to add it to your bag or purchase immediately.
        </p>
        <div style="margin-top: 16px;">
          <button type="button" class="btn btn--outline" id="browseFromEmptyBag"><span>Browse Creations</span></button>
        </div>
      `;
      document.getElementById('browseFromEmptyBag')?.addEventListener('click', () => {
        bagDialog?.close();
        document.getElementById('bestsellers')?.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      });
      return;
    }

    if (bagViewMode === 'checkout') {
      const subtotal = getCartSubtotal();
      const itemCount = cart.reduce((s, i) => s + i.qty, 0);
      bagDialogBody.innerHTML = `
        <form class="checkout-panel" id="atelierCheckoutForm">
          <div class="checkout-confirm-box">
            <span class="label-tracked">Acquisition Summary</span>
            <p class="drawer-item__meta">${itemCount} ${itemCount === 1 ? 'creation' : 'creations'} · Complimentary Insured Shipping · 30-Day Returns</p>
            <p class="bag-summary__total">${formatEuro(subtotal)}</p>
          </div>
          <div class="checkout-field">
            <label class="label-tracked" for="checkoutName">Full Name</label>
            <input class="checkout-input" id="checkoutName" type="text" required placeholder="Camille Laurent" />
          </div>
          <div class="checkout-field">
            <label class="label-tracked" for="checkoutEmail">Email for Certificate &amp; Tracking</label>
            <input class="checkout-input" id="checkoutEmail" type="email" required placeholder="camille@example.com" />
          </div>
          <div class="checkout-field">
            <label class="label-tracked" for="checkoutAddress">Delivery Address</label>
            <input class="checkout-input" id="checkoutAddress" type="text" required placeholder="14 Rue de la Paix, Paris" />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn--outline" id="backToBagBtn"><span>Back to Bag</span></button>
            <button type="submit" class="btn btn--primary"><span>Complete Purchase · ${formatEuro(subtotal)}</span></button>
          </div>
        </form>
      `;

      document.getElementById('backToBagBtn')?.addEventListener('click', () => {
        bagViewMode = 'cart';
        renderBagDialog();
      });

      document.getElementById('atelierCheckoutForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('checkoutName');
        const emailInput = document.getElementById('checkoutEmail');
        const recipient = nameInput?.value.trim() || 'Guest';
        const email = emailInput?.value.trim() || 'atelier@violette.paris';

        lastOrderSummary = {
          recipient,
          email,
          count: itemCount,
          total: subtotal,
          ref: `VLT-${Math.floor(100000 + Math.random() * 900000)}`,
        };

        cart = [];
        persistCart();
        syncCounts();
        bagViewMode = 'confirmed';
        renderBagDialog();
      });
      return;
    }

    // Standard Bag View
    const list = document.createElement('div');
    list.className = 'drawer-list';

    cart.forEach((item, index) => {
      const product = getProductById(item.id);
      if (!product) return;

      const row = document.createElement('div');
      row.className = 'drawer-item';
      row.innerHTML = `
        <img class="drawer-item__img" src="${product.image}" alt="${product.name}" />
        <div class="drawer-item__info">
          <h3 class="drawer-item__title">${product.name}</h3>
          <p class="drawer-item__meta">${item.variant} · ${product.colour}</p>
          <p class="drawer-item__price">${formatEuro(product.price * item.qty)}</p>
        </div>
        <div class="drawer-item__controls">
          <div class="qty-control" aria-label="Quantity">
            <button type="button" class="qty-btn" data-qty-dec="${index}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${index}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="text-action-btn" data-bag-remove="${index}">Remove</button>
        </div>
      `;

      row.querySelector('[data-qty-dec]')?.addEventListener('click', () => {
        if (cart[index].qty > 1) {
          cart[index].qty -= 1;
        } else {
          cart.splice(index, 1);
        }
        persistCart();
        syncCounts();
        renderBagDialog();
      });

      row.querySelector('[data-qty-inc]')?.addEventListener('click', () => {
        cart[index].qty += 1;
        persistCart();
        syncCounts();
        renderBagDialog();
      });

      row.querySelector('[data-bag-remove]')?.addEventListener('click', () => {
        cart.splice(index, 1);
        persistCart();
        syncCounts();
        renderBagDialog();
      });

      list.appendChild(row);
    });

    const subtotal = getCartSubtotal();
    const summary = document.createElement('div');
    summary.className = 'bag-summary';
    summary.innerHTML = `
      <div class="bag-summary__row">
        <span class="label-tracked">Insured Shipping</span>
        <span>Complimentary</span>
      </div>
      <div class="bag-summary__row">
        <span class="label-tracked">Total</span>
        <strong class="bag-summary__total">${formatEuro(subtotal)}</strong>
      </div>
      <button type="button" class="btn btn--primary" id="proceedToBuyBtn">
        <span>Proceed to Buy</span>
      </button>
    `;

    bagDialogBody.append(list, summary);
    document.getElementById('proceedToBuyBtn')?.addEventListener('click', () => {
      bagViewMode = 'checkout';
      renderBagDialog();
    });
  };

  const openBagDialog = (mode = 'cart') => {
    bagViewMode = mode;
    renderBagDialog();
    if (bagDialog instanceof HTMLDialogElement) {
      showTopDialog(bagDialog);
    }
  };

  /* ------------------------------------------------------------------------
     Sticky Navbar, Scroll Reveals, Parallax & Custom Cursor
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };

  const initScrollReveals = () => {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  };

  const heroSection = document.getElementById('hero');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  let scrollTicking = false;

  const applyParallax = () => {
    if (!heroSection || !parallaxEls.length) return;
    if (prefersReducedMotion()) {
      parallaxEls.forEach((el) => {
        el.style.transform = '';
      });
      return;
    }

    const scrollY = window.scrollY;
    const heroLimit = heroSection.offsetTop + heroSection.offsetHeight + 160;
    if (scrollY > heroLimit) return;

    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0');
      const offset = Math.round(scrollY * speed * 100) / 100;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
  };

  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateHeaderState();
      applyParallax();
      scrollTicking = false;
    });
  };

  const initCustomCursor = () => {
    const cursorRing = document.getElementById('cursorRing');
    const cursorDot = document.getElementById('cursorDot');
    if (!cursorLayer || !cursorRing || !cursorDot) return;

    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSparkleX = -100;
    let lastSparkleY = -100;
    let rafId = null;

    const SPARKLE_POOL_SIZE = 14;
    const sparklePool = [];
    let sparkleIndex = 0;

    for (let i = 0; i < SPARKLE_POOL_SIZE; i += 1) {
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.classList.add('cursor-sparkle');
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', 'M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7Z');
      path.setAttribute('fill', '#C9956B');
      svg.appendChild(path);
      cursorLayer.appendChild(svg);
      sparklePool.push(svg);
    }

    const spawnSparkle = (x, y) => {
      const node = sparklePool[sparkleIndex];
      sparkleIndex = (sparkleIndex + 1) % SPARKLE_POOL_SIZE;
      const driftX = (Math.random() - 0.5) * 18;
      const driftY = 6 + Math.random() * 14;
      const startScale = 0.55 + Math.random() * 0.5;
      const startRot = Math.random() * 45;

      node.animate(
        [
          { opacity: 0.65, transform: `translate3d(${x}px, ${y}px, 0) scale(${startScale}) rotate(${startRot}deg)` },
          { opacity: 0, transform: `translate3d(${x + driftX}px, ${y + driftY}px, 0) scale(0.15) rotate(${startRot + 42}deg)` },
        ],
        { duration: 720, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'forwards' }
      );
    };

    const renderCursor = () => {
      if (!isCursorActive) {
        rafId = null;
        return;
      }
      ringX += (pointerX - ringX) * 0.18;
      ringY += (pointerY - ringY) * 0.18;
      cursorDot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = window.requestAnimationFrame(renderCursor);
    };

    const enableCursor = () => {
      if (!finePointerQuery.matches || prefersReducedMotion() || isCursorActive) return;
      isCursorActive = true;
      document.body.classList.add('has-custom-cursor');
      promoteCursorToTopLayer();
    };

    const disableCursor = () => {
      isCursorActive = false;
      document.body.classList.remove('has-custom-cursor', 'cursor-visible', 'cursor-in-top-layer');
      if (typeof cursorLayer.hidePopover === 'function') {
        try {
          if (cursorLayer.matches(':popover-open')) cursorLayer.hidePopover();
        } catch {
          // Ignore popover state errors
        }
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const interactiveSelector = 'a, button, input, .product-card, .category-card';

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!isCursorActive) enableCursor();
      if (!isCursorActive) return;

      pointerX = e.clientX;
      pointerY = e.clientY;

      if (!document.body.classList.contains('cursor-visible')) {
        ringX = pointerX;
        ringY = pointerY;
        lastSparkleX = pointerX;
        lastSparkleY = pointerY;
        document.body.classList.add('cursor-visible');
      }

      if (Math.hypot(pointerX - lastSparkleX, pointerY - lastSparkleY) >= 28) {
        spawnSparkle(pointerX, pointerY);
        lastSparkleX = pointerX;
        lastSparkleY = pointerY;
      }

      const target = e.target instanceof Element ? e.target.closest(interactiveSelector) : null;
      cursorRing.classList.toggle('is-hovering', Boolean(target));

      if (!rafId) rafId = window.requestAnimationFrame(renderCursor);
    });

    document.addEventListener('pointerleave', () => {
      document.body.classList.remove('cursor-visible');
    });

    const syncCursorEligibility = () => {
      if (!finePointerQuery.matches || prefersReducedMotion()) disableCursor();
    };

    finePointerQuery.addEventListener('change', syncCursorEligibility);
    reducedMotionQuery.addEventListener('change', () => {
      syncCursorEligibility();
      applyParallax();
    });
  };

  /* ------------------------------------------------------------------------
     Mobile Drawer, Search & Dialog Bindings
     ------------------------------------------------------------------------ */
  const initMobileDrawer = () => {
    const openBtn = document.getElementById('mobileMenuBtn');
    const closeBtn = document.getElementById('mobileMenuClose');
    const drawer = document.getElementById('mobileDrawer');
    if (!openBtn || !closeBtn || !drawer) return;

    const closeDrawer = () => {
      drawer.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    };

    openBtn.addEventListener('click', () => {
      drawer.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    });

    closeBtn.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('[data-close-drawer], .mobile-drawer__link').forEach((el) => {
      el.addEventListener('click', () => {
        drawer.hidden = true;
        openBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
    });
  };

  const initDialogsAndFilters = () => {
    // Category arch triggers
    categoryCards.forEach((card) => {
      card.addEventListener('click', () => {
        const cat = card.dataset.categoryTrigger;
        if (cat) setCategoryFilter(cat, true);
      });
    });

    // Footer category links
    document.querySelectorAll('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = link.getAttribute('data-footer-filter');
        if (cat) setCategoryFilter(cat, true);
      });
    });

    // Filter bar pills
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;
        if (filter) setCategoryFilter(filter, false);
      });
    });

    // Search Dialog
    const searchBtn = document.getElementById('searchToggleBtn');
    const searchDialog = document.getElementById('searchDialog');
    const searchInput = document.getElementById('atelierSearchInput');
    const resultsList = document.getElementById('searchResultsList');

    const renderSearchResults = (query) => {
      if (!resultsList) return;
      const q = query.trim().toLowerCase();
      const matches = q
        ? PRODUCTS.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.categoryLabel.toLowerCase().includes(q) ||
              p.shortSpecs.toLowerCase().includes(q) ||
              p.colour.toLowerCase().includes(q)
          )
        : PRODUCTS;

      resultsList.innerHTML = '';
      if (!matches.length) {
        resultsList.innerHTML = '<li class="atelier-dialog__empty">No creations match that stone or silhouette.</li>';
        return;
      }

      matches.forEach((item) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'atelier-search-item';
        btn.innerHTML = `
          <span class="atelier-search-item__left">
            <img class="atelier-search-item__thumb" src="${item.image}" alt="" />
            <span>
              <span class="atelier-search-item__title">${item.name}</span>
              <span class="atelier-search-item__sub">${item.categoryLabel} · ${item.colour}</span>
            </span>
          </span>
          <span class="atelier-search-item__meta">${item.priceFormatted}</span>
        `;
        btn.addEventListener('click', () => {
          searchDialog?.close();
          openProductModal(item.id);
        });
        li.appendChild(btn);
        resultsList.appendChild(li);
      });
    };

    searchBtn?.addEventListener('click', () => {
      renderSearchResults(searchInput?.value || '');
      if (searchDialog instanceof HTMLDialogElement) {
        showTopDialog(searchDialog);
        searchInput?.focus();
      }
    });

    searchInput?.addEventListener('input', () => renderSearchResults(searchInput.value));

    // Likes Dialog
    document.getElementById('likesToggleBtn')?.addEventListener('click', () => {
      renderLikesDialog();
      if (likesDialog instanceof HTMLDialogElement) showTopDialog(likesDialog);
    });

    // Bag Dialog
    document.getElementById('bagToggleBtn')?.addEventListener('click', () => {
      openBagDialog('cart');
    });

    // Close controls & backdrop click for all <dialog> elements
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-close-dialog');
        const dlg = targetId ? document.getElementById(targetId) : null;
        if (dlg instanceof HTMLDialogElement) dlg.close();
      });
    });

    const bridalModal = document.getElementById('bridalModal');
    [productModal, bridalModal, searchDialog, likesDialog, bagDialog].forEach((dlg) => {
      if (!(dlg instanceof HTMLDialogElement)) return;
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });
  };

  /* ------------------------------------------------------------------------
     Hero Presentation Switch (Atelier Sketch <-> Studio Photo)
     ------------------------------------------------------------------------ */
  const initHeroStageToggle = () => {
    const heroArch = document.querySelector('.hero-arch');
    const buttons = Array.from(document.querySelectorAll('[data-hero-mode]'));
    if (!heroArch || !buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isPhoto = btn.dataset.heroMode === 'photo';
        heroArch.classList.toggle('is-photo-mode', isPhoto);
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });
  };

  /* ------------------------------------------------------------------------
     Bespoke Bridal Salon & Stone Studio
     ------------------------------------------------------------------------ */
  const initBridalStudio = () => {
    const openBtn = document.getElementById('reserveVisitBtn');
    const modal = document.getElementById('bridalModal');
    const canvas = document.getElementById('bridalRingCanvas');
    const summary = document.getElementById('bridalPreviewSummary');
    const form = document.getElementById('bridalBookingForm');
    const confirmNote = document.getElementById('bridalConfirmNote');
    const dateInput = document.getElementById('bridalDate');
    if (!openBtn || !(modal instanceof HTMLDialogElement) || !canvas) return;

    if (dateInput) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      dateInput.min = tomorrow;
      dateInput.value = tomorrow;
    }

    const state = { cut: 'oval', hue: 'lavender', setting: 'cathedral' };

    const hueMap = {
      lavender: { label: 'Lavender Amethyst', fill: 'url(#gem-lilac)' },
      royal: { label: 'Royal Violet', fill: 'url(#gem-amethyst)' },
      aubergine: { label: 'Aubergine Spinel', fill: 'url(#gem-aubergine)' },
      diamond: { label: 'D–F Diamond', fill: 'url(#gem-diamond)' },
    };

    const cutLabels = {
      oval: 'Oval',
      pear: 'Pear',
      emerald: 'Emerald',
      cushion: 'Cushion',
    };

    const settingLabels = {
      cathedral: 'Cathedral 18k Rose Gold',
      halo: 'Pavé Diamond Halo · 18k Rose Gold',
    };

    const renderBridalPreview = () => {
      const gem = hueMap[state.hue] || hueMap.lavender;
      let stoneShape = '';
      let facetShape = '';
      let haloShape = '';

      if (state.cut === 'oval') {
        stoneShape = `<ellipse cx="120" cy="82" rx="24" ry="30" fill="${gem.fill}" stroke="url(#rg-metal)" stroke-width="2.4" />`;
        facetShape = `<polygon points="120,57 135,73 135,91 120,107 105,91 105,73" fill="#F7F3FB" fill-opacity="0.25" stroke="#F7F3FB" stroke-opacity="0.65" stroke-width="0.7" />`;
        haloShape = `<ellipse cx="120" cy="82" rx="31" ry="37" stroke="#F7F3FB" stroke-width="2.2" stroke-dasharray="2.5 3.5" />`;
      } else if (state.cut === 'pear') {
        stoneShape = `<path d="M120 48 C134 68, 146 84, 146 97 C146 110, 134 118, 120 118 C106 118, 94 110, 94 97 C94 84, 106 68, 120 48 Z" fill="${gem.fill}" stroke="url(#rg-metal)" stroke-width="2.4" />`;
        facetShape = `<polygon points="120,58 134,90 120,111 106,90" fill="#F7F3FB" fill-opacity="0.26" stroke="#F7F3FB" stroke-opacity="0.65" stroke-width="0.7" />`;
        haloShape = `<path d="M120 40 C138 64, 153 82, 153 98 C153 115, 138 126, 120 126 C102 126, 87 115, 87 98 C87 82, 102 64, 120 40 Z" stroke="#F7F3FB" stroke-width="2.2" stroke-dasharray="2.5 3.5" fill="none" />`;
      } else if (state.cut === 'emerald') {
        stoneShape = `<polygon points="104,54 136,54 144,62 144,102 136,110 104,110 96,102 96,62" fill="${gem.fill}" stroke="url(#rg-metal)" stroke-width="2.4" />`;
        facetShape = `<rect x="105" y="64" width="30" height="36" rx="2" fill="#F7F3FB" fill-opacity="0.22" stroke="#F7F3FB" stroke-opacity="0.7" stroke-width="0.8" />`;
        haloShape = `<polygon points="100,47 140,47 151,58 151,106 140,117 100,117 89,106 89,58" stroke="#F7F3FB" stroke-width="2.2" stroke-dasharray="2.5 3.5" fill="none" />`;
      } else {
        stoneShape = `<rect x="94" y="56" width="52" height="52" rx="16" fill="${gem.fill}" stroke="url(#rg-metal)" stroke-width="2.4" />`;
        facetShape = `<polygon points="120,62 140,82 120,102 100,82" fill="#F7F3FB" fill-opacity="0.26" stroke="#F7F3FB" stroke-opacity="0.65" stroke-width="0.7" />`;
        haloShape = `<rect x="86" y="48" width="68" height="68" rx="21" stroke="#F7F3FB" stroke-width="2.2" stroke-dasharray="2.5 3.5" fill="none" />`;
      }

      canvas.innerHTML = `
        <svg viewBox="0 0 240 240" fill="none" role="img" aria-label="Bespoke ring preview">
          <circle cx="120" cy="126" r="88" fill="url(#soft-glow)" />
          <ellipse cx="120" cy="144" rx="58" ry="48" stroke="url(#rg-metal)" stroke-width="9.5" />
          <ellipse cx="120" cy="144" rx="58" ry="48" stroke="#EED2B8" stroke-width="1.2" opacity="0.75" />
          ${state.setting === 'halo' ? haloShape : ''}
          ${stoneShape}
          ${facetShape}
        </svg>
      `;

      if (summary) {
        summary.textContent = `${cutLabels[state.cut]} ${gem.label} · ${settingLabels[state.setting]}`;
      }
    };

    document.querySelectorAll('[data-bridal-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.dataset.bridalOpt;
        const val = btn.dataset.val;
        if (!group || !val) return;
        state[group] = val;
        document.querySelectorAll(`[data-bridal-opt="${group}"]`).forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderBridalPreview();
      });
    });

    openBtn.addEventListener('click', () => {
      if (confirmNote) confirmNote.textContent = '';
      renderBridalPreview();
      showTopDialog(modal);
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const guest = document.getElementById('bridalGuestName')?.value.trim() || 'Guest';
      const dateVal = dateInput?.value || 'upcoming date';
      if (confirmNote) {
        confirmNote.textContent = `Merci, ${guest} — your private viewing for a ${cutLabels[state.cut]} ${hueMap[state.hue].label} (${settingLabels[state.setting]}) is reserved for ${dateVal} at 14 Rue de la Paix.`;
      }
    });
  };

  /* ------------------------------------------------------------------------
     Interactive Four Cs Guide
     ------------------------------------------------------------------------ */
  const initFourCsGuide = () => {
    const frame = document.getElementById('diamondPhotoFrame');
    const spotlightLabel = document.getElementById('spotlightLabel');
    const spotlightText = document.getElementById('spotlightText');
    const tabs = Array.from(document.querySelectorAll('[data-c-key]'));
    if (!frame || !spotlightLabel || !spotlightText || !tabs.length) return;

    const details = {
      cut: {
        label: '01 · Cut Highlight',
        text: 'Notice the symmetrical star and triangular facets—each angle is polished to bounce light straight back to your eye.',
      },
      colour: {
        label: '02 · Colour Highlight',
        text: 'Pure D–F colourless diamonds show crisp white flashes with zero yellow cast, contrasting naturally with rose gold.',
      },
      clarity: {
        label: '03 · Clarity Highlight',
        text: 'Zoomed into the stone table: loupe-clean VVS1–IF crystal structure keeps the interior clear and glassy.',
      },
      carat: {
        label: '04 · Carat Highlight',
        text: 'Full stone silhouette: carat weight is balanced with band and setting proportions for comfortable daily wear.',
      },
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.cKey;
        const info = key ? details[key] : null;
        if (!info) return;

        frame.dataset.cFocus = key;
        spotlightLabel.textContent = info.label;
        spotlightText.textContent = info.text;

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
      });
    });
  };

  /* ------------------------------------------------------------------------
     Newsletter Form
     ------------------------------------------------------------------------ */
  const initNewsletter = () => {
    const form = document.getElementById('newsletterForm');
    const input = document.getElementById('newsletterEmail');
    const status = document.getElementById('newsletterStatus');
    if (!form || !input || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        status.textContent = 'Please enter a valid email address for our salon dispatches.';
        input.focus();
        return;
      }

      status.textContent = 'Merci — your invitation to La Lettre Violette is confirmed.';
      form.reset();
    });
  };

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  syncCounts();
  renderProductGrid();
  updateHeaderState();
  initScrollReveals();
  applyParallax();
  initCustomCursor();
  initMobileDrawer();
  initDialogsAndFilters();
  initHeroStageToggle();
  initBridalStudio();
  initFourCsGuide();
  initNewsletter();

  window.addEventListener('scroll', onScroll, { passive: true });
})();
