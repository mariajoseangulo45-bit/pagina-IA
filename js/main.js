// Delicias del Ayer - Core Vanilla JavaScript Engine
const imagenURL = rev.imagenURL || "https://via.placeholder.com/80";
document.addEventListener('DOMContentLoaded', () => {
  // State variables
  let cartCount = 0;
  let favoriteCount = 0;
  let activeCategory = 'all';
  let showSugarFreeOnly = false;
  let userRating = 5;
  let datos = []; // Lista de objetos para simular base de datos con Google Sheets
  let localReviews = []; // Lista de reseñas agregadas localmente por el usuario

  // Cache DOM Elements
  const cartBadge = document.getElementById('cart-badge');
  const favBadge = document.getElementById('fav-badge');
  const cartBtn = document.getElementById('cart-button');
  const favBtn = document.getElementById('fav-button');
  
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const sideNav = document.getElementById('side-nav');
  const overlay = document.getElementById('side-nav-overlay');
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sugarToggle = document.getElementById('sugar-filter');
  const productContainer = document.getElementById('product-grid');
  
  const storeStatusNavbar = document.getElementById('store-status-navbar');
  const storeStatusBadge = document.getElementById('store-status-badge');
  
  const starInputs = document.querySelectorAll('.interactive-star');
  const reviewForm = document.getElementById('review-form');
  const reviewsContainer = document.getElementById('reviews-container');

  // Load state or set defaults
  updateCartBadge();
  updateFavBadge();
  initStoreClock();

  // 1. Interactive Mobile Sidebar
  if (menuToggle && menuClose && sideNav && overlay) {
    const handleToggle = (open) => {
      if (open) {
        sideNav.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.add('opacity-100'), 10);
        document.body.style.overflow = 'hidden';
      } else {
        sideNav.classList.add('translate-x-full');
        overlay.classList.remove('opacity-100');
        setTimeout(() => overlay.classList.add('hidden'), 300);
        document.body.style.overflow = '';
      }
    };

    menuToggle.addEventListener('click', () => handleToggle(true));
    menuClose.addEventListener('click', () => handleToggle(false));
    overlay.addEventListener('click', () => handleToggle(false));

    // Handle mobile link redirection dismissal
    document.querySelectorAll('#side-nav a').forEach(link => {
      link.addEventListener('click', () => handleToggle(false));
    });
  }

  // 2. Real-time Open/Closed Hours check
  function initStoreClock() {
    function refreshStatus() {
      // Bucaramanga, Colombia has GMT-5 time
      // Let's calculate GMT-5 time from the system clock
      const d = new Date();
      const utcTime = d.getTime() + (d.getTimezoneOffset() * 60000);
      const colombiaOffset = -5;
      const colTime = new Date(utcTime + (3600000 * colombiaOffset));
      
      const day = colTime.getDay(); // 0: Sunday, 1-6: Mon-Sat
      const hour = colTime.getHours();
      const minute = colTime.getMinutes();
      const timeInDec = hour + (minute / 60);

      let isOpen = false;
      let scheduleStr = "";

      if (day >= 1 && day <= 6) { // Mon-Sat (8:00 AM - 9:00 PM)
        isOpen = (timeInDec >= 8 && timeInDec < 21);
        scheduleStr = "Lun - Sáb: 8:00 AM - 9:00 PM";
      } else { // Sun (10:00 AM - 7:00 PM)
        isOpen = (timeInDec >= 10 && timeInDec < 19);
        scheduleStr = "Dom: 10:00 AM - 7:00 PM";
      }

      // Update navbar status
      if (storeStatusNavbar) {
        if (isOpen) {
          storeStatusNavbar.className = "hidden sm:flex items-center gap-1.5 px-3 py-1 cursor-help hover:opacity-90 transition-all rounded-full bg-[#E6F4EA] text-[#137333] text-xs font-semibold";
          storeStatusNavbar.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#137333]"></span> Abierto Ahora`;
          storeStatusNavbar.title = `Nuestra tienda está atendiendo hoy. Horario: ${scheduleStr}`;
        } else {
          storeStatusNavbar.className = "hidden sm:flex items-center gap-1.5 px-3 py-1 cursor-help hover:opacity-90 transition-all rounded-full bg-[#FCE8E6] text-[#C5221F] text-xs font-semibold";
          storeStatusNavbar.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#C5221F]"></span> Cerrado`;
          storeStatusNavbar.title = `Nuestra tienda está cerrada temporalmente. Abrimos pronto!`;
        }
      }

      // Update footer/contact badge status
      if (storeStatusBadge) {
        if (isOpen) {
          storeStatusBadge.className = "px-6 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 bg-[#E6F4EA] text-[#137333] shadow-inner";
          storeStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#137333] animate-pulse"></span> ABIERTO AHORA`;
        } else {
          storeStatusBadge.className = "px-6 py-2.5 rounded-full font-bold text-sm inline-flex items-center gap-2 bg-[#FCE8E6] text-[#C5221F] shadow-inner";
          storeStatusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#C5221F]"></span> CERRADO - ABRE PRONTO`;
        }
      }
    }

    refreshStatus();
    setInterval(refreshStatus, 30000); // refresh status indicators every 30 seconds
  }

  // 3. Product Catalog Interaction (Cart and Favorites updates with Pulse Animations)
  window.addEventListener('click', (e) => {
    // Add to Cart triggered
    if (e.target.closest('.btn-add-to-cart')) {
      const btn = e.target.closest('.btn-add-to-cart');
      const itemTitle = btn.dataset.item || "Producto";
      
      cartCount++;
      updateCartBadge();
      triggerPulsing(cartBtn);
      showTemporaryToast(`¡Has añadido "${itemTitle}" al carrito de compras!`);
    }

    // Add to Favorite triggered
    if (e.target.closest('.btn-add-favorite')) {
      const btn = e.target.closest('.btn-add-favorite');
      const heartIcon = btn.querySelector('svg');
      const itemTitle = btn.dataset.item || "Producto";
      
      // Toggle color and count
      if (btn.classList.contains('active')) {
        btn.classList.remove('active');
        if (heartIcon) {
          heartIcon.setAttribute('fill', 'none');
          heartIcon.setAttribute('stroke', 'currentColor');
        }
        favoriteCount = Math.max(0, favoriteCount - 1);
        showTemporaryToast(`Eliminado "${itemTitle}" de tus favoritos.`);
      } else {
        btn.classList.add('active');
        if (heartIcon) {
          heartIcon.setAttribute('fill', 'currentColor');
          heartIcon.setAttribute('stroke', 'none');
        }
        favoriteCount++;
        triggerPulsing(favBtn);
        showTemporaryToast(`¡Guardado "${itemTitle}" en tus favoritos!`);
      }
      updateFavBadge();
    }
  });

  function updateCartBadge() {
    if (cartBadge) {
      cartBadge.innerText = cartCount;
      if (cartCount > 0) {
        cartBadge.classList.remove('hidden');
      } else {
        cartBadge.classList.add('hidden');
      }
    }
  }

  function updateFavBadge() {
    if (favBadge) {
      favBadge.innerText = favoriteCount;
      if (favoriteCount > 0) {
        favBadge.classList.remove('hidden');
      } else {
        favBadge.classList.add('hidden');
      }
    }
  }

  function triggerPulsing(element) {
    if (!element) return;
    element.classList.add('animate-pulse-on-click');
    setTimeout(() => {
      element.classList.remove('animate-pulse-on-click');
    }, 800);
  }

  // 4. Toast notifications setup
  function showTemporaryToast(message) {
    const existing = document.getElementById('sweet-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'sweet-toast';
    toast.className = 'fixed bottom-6 right-6 z-50 bg-[#4A3537] text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 transition-opacity duration-300 max-w-sm border-l-4 border-[#FBDADB] font-medium';
    toast.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FBDADB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"/><path d="m9 11.5 3 3 5-5"/></svg>
      <span>${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // 5. Advanced Category and Healthy Toggle Filter Functionality
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Toggle Active Button Styles
        filterBtns.forEach(b => {
          b.classList.remove('bg-[#70585B]', 'text-white', 'shadow-md');
          b.classList.add('bg-[#F5EAE0]', 'text-[#4A3537]', 'hover:bg-[#EBDDD0]');
        });

        btn.classList.remove('bg-[#F5EAE0]', 'text-[#4A3537]', 'hover:bg-[#EBDDD0]');
        btn.classList.add('bg-[#70585B]', 'text-white', 'shadow-md');

        activeCategory = btn.dataset.category || 'all';
        applyCatalogFilters();
      });
    });
  }

  if (sugarToggle) {
    sugarToggle.addEventListener('change', () => {
      showSugarFreeOnly = sugarToggle.checked;
      applyCatalogFilters();
    });
  }

  function applyCatalogFilters() {
    const items = document.querySelectorAll('.catalog-item');
    let visibleCount = 0;

    items.forEach(item => {
      const fitsCategory = (activeCategory === 'all' || item.dataset.type === activeCategory);
      const fitsSugarFree = (!showSugarFreeOnly || item.dataset.sugar === 'sin-azucar');

      if (fitsCategory && fitsSugarFree) {
        item.style.display = 'block';
        item.style.opacity = '0';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        }, 50);
        visibleCount++;
      } else {
        item.style.transform = 'scale(0.95)';
        item.style.opacity = '0';
        setTimeout(() => {
          item.style.display = 'none';
        }, 200);
      }
    });

    // Check empty state
    const emptyState = document.getElementById('catalog-empty-state');
    if (visibleCount === 0) {
      if (!emptyState) {
        const div = document.createElement('div');
        div.id = 'catalog-empty-state';
        div.className = 'col-span-full py-16 text-center text-[#7E6365]';
        div.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="mx-auto mb-4 opacity-50"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <p class="font-heading-serif text-xl font-bold mb-1">No se encontraron postres</p>
          <p class="text-sm">Intenta cambiando el filtro de azúcar o la categoría elegida.</p>
        `;
        productContainer.appendChild(div);
      }
    } else if (emptyState) {
      emptyState.remove();
    }
  }

  // 6. Star selection mechanism for Custom Reviews Form
  if (starInputs.length > 0) {
    starInputs.forEach(star => {
      star.addEventListener('click', () => {
        userRating = parseInt(star.dataset.star) || 5;
        
        // Highlight active stars
        starInputs.forEach(s => {
          const sVal = parseInt(s.dataset.star);
          if (sVal <= userRating) {
            s.setAttribute('fill', 'currentColor');
            s.style.color = 'var(--text-coffee)';
          } else {
            s.setAttribute('fill', 'none');
            s.style.color = 'var(--text-coffee-light)';
          }
        });
      });
    });
  }

  // 7. Dynamic User Testimonial Submission with Average Counter and Local Storage
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const uNameInput = reviewForm.querySelector('[placeholder="Tu nombre"]');
      const uCommentText = reviewForm.querySelector('[placeholder="¿Qué fue lo que más te gustó?"]');
      
      if (!uNameInput || !uNameInput.value.trim() || !uCommentText || !uCommentText.value.trim()) {
        showTemporaryToast('Por favor, rellena todos los campos antes de enviar.');
        return;
      }

      const userName = uNameInput.value.trim();
      const userComment = uCommentText.value.trim();

      // Guardar el comentario nuevo a la lista local
      localReviews.unshift({
        nombre: userName,
        comentario: userComment,
        calificacion: userRating
      });

      // Renderizar el contenedor de reviews actualizado
      renderAllReviews();

      // Visual feedback on form submit button
      const submitBtn = reviewForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '¡Gracias por compartir tu opinión!';
      submitBtn.classList.remove('bg-[#70585B]');
      submitBtn.classList.add('bg-[#37A174]');

      // Reset form controls
      reviewForm.reset();
      userRating = 5;
      starInputs.forEach(s => {
        s.setAttribute('fill', 'currentColor');
        s.style.color = 'var(--text-coffee)';
      });

      showTemporaryToast('¡Tu reseña ha sido publicada con éxito!');

      // Return button to state after 3.5 seconds
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('bg-[#37A174]');
        submitBtn.classList.add('bg-[#70585B]');
      }, 3500);
    });
  }

  // 8. Integración dinámica del simulador de Base de Datos con Google Sheets
  async function obtenerDatosSheets(){
    const url="https://docs.google.com/spreadsheets/d/1t7uJYrbdcbMosI1oYUhtms47e-f4ChIW-IysFDdNrV0/gviz/tq?tqx=out.json&gid=0";
 
    const res= await fetch(url);
    const text= await res.text();
 
    //Limpiar wrapper de Google.
    const jsonString= text.replace("/*O_o*/", "")
    .replace("google.visualization.Query.setResponse(", "")
    .slice(0, -2);
 
    const json= JSON.parse(jsonString);
    
    //Convertir rows + cols -> array de objetos
 
    return json.table.rows.map(row =>{
        const obj={};
 
        row.c.forEach((cell, i)=>{
            //label es el nombre de la columna de Google Sheets:
            //ejemplo ("Id", "nombre", "Descripcion")
            //se usa como clave del objeto para construir un
            //json legible.
            obj[json.table.cols[i].label] = cell ? cell.v: null;
        });
        return obj;
    });
  }

  async function main() {
    try {
      datos = await obtenerDatosSheets();
      console.clear();
      console.log("Datos obtenidos de Google Sheets:", datos);
      
      // Renderizar con los últimos datos de Google Sheets
      renderAllReviews();
    } catch(err) {
      console.error("Error al sincronizar con Google Sheets: ", err);
    }
  }

  // Renderizador principal unificado para comentarios locales y de Google Sheets
  function renderAllReviews() {
    if (!reviewsContainer) return;

    // Limpiamos el contenedor
    reviewsContainer.innerHTML = '';

    // A. Pintamos las opiniones del usuario local en esta sesión
    localReviews.forEach(rev => {
      const acronym = rev.nombre.substring(0, 2).toUpperCase();
      const starsHTML = Array(5).fill(0).map((_, i) => {
        const fillValue = i < rev.calificacion ? 'fill="currentColor"' : 'fill="none"';
        return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" ${fillValue} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      }).join('');

      const reviewCard = document.createElement('div');
      reviewCard.className = 'bg-[#FDF9F5] p-6 md:p-8 rounded-3xl border-2 border-[#70585B]/30 shadow-md transition-all hover:-translate-y-1';
      reviewCard.innerHTML = `
        <div class="flex items-center justify-between mb-4">
          <div class="flex text-[#D6973E] gap-1">
            ${starsHTML}
          </div>
          <span class="text-[10px] bg-roseCustom text-roseCustom-dark font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">Tu Reseña</span>
        </div>
        <p class="font-reading text-[#4A3537] mb-6 italic">"${rev.comentario}"</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-[#FCF7F2] border border-[#70585B]/20 flex items-center justify-center font-bold text-[#70585B] text-sm">${acronym}</div>
          <div>
            <p class="font-heading-sans text-sm font-bold text-[#4A3537]">${rev.nombre}</p>
            <p class="text-[10px] text-[#7E6365] font-semibold tracking-wider uppercase">Cliente de la Sesión</p>
          </div>
           <div class="flex items-center gap-3">
    <img src="${rev.imagenes}" alt="${nombre}" class="w-10 h-10 rounded-full border border-[#70585B]/20 object-cover" />
    <div>
        </div>
      `;
      reviewsContainer.appendChild(reviewCard);
    });

    // B. Pintamos las opiniones obtenidas en tiempo real de Google Sheets (Database Simulator)
    if (datos && Array.isArray(datos)) {
      datos.forEach((rev, index) => {
        const nombre = rev.nombre || "Sabor de Bucaramanga";
        const comentario = rev.comentario || "Excelente servicio tradicional.";
        const acronym = nombre.substring(0, 2).toUpperCase();

        // Creamos una calificación estética de 4 y 5 estrellas alternada
        const rating = (index % 3 === 0) ? 4 : 5;
        const starsHTML = Array(5).fill(0).map((_, i) => {
          const fillValue = i < rating ? 'fill="currentColor"' : 'fill="none"';
          return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" ${fillValue} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        }).join('');

        const reviewCard = document.createElement('div');
        reviewCard.className = 'bg-cream-light p-6 md:p-8 rounded-3xl border border-[#F5EAE0]/50 shadow-sm transition-transform duration-300 hover:-translate-y-1';
        reviewCard.innerHTML = `
          <div class="flex items-center justify-between mb-4">
            <div class="flex text-[#D6973E] gap-1">
              ${starsHTML}
            </div>
            <span class="text-[9px] bg-mintCustom text-mintCustom-dark font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <span class="w-1.5 h-1.5 rounded-full bg-[#37A174] animate-pulse"></span> Sheets DB Connected
            </span>
          </div>
          <p class="font-reading text-sm text-[#4A3537] mb-6 italic leading-relaxed">"${comentario}"</p>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-[#FCF7F2] border border-[#70585B]/20 flex items-center justify-center font-bold text-[#70585B] text-sm">${acronym}</div>
            <div>
              <p class="font-heading-sans text-sm font-bold text-coffee">${nombre}</p>
              <p class="text-[10px] text-coffee-light font-semibold tracking-wider uppercase">Sincronizado de Google Sheets</p>
            </div>
          </div>
        `;
        reviewsContainer.appendChild(reviewCard);
      });
    }
  }

  // Ejecución e intervalo de sincronización
  setInterval(main, 5000);
  main();

  // Smooth movement scroll offsets
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});
