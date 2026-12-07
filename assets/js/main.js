/* Together 2 Thrive — Minimal Accessible Vanilla JS
 * Security: Zero innerHTML, zero eval, allowlisted YouTube IDs only (CTL-INP-001)
 */
(() => {
  'use strict';

  /* 1. Announcement bar dismiss */
  const announcement = document.querySelector('[data-announcement]');
  const dismissBtn = document.querySelector('[data-dismiss-announcement]');
  if (announcement && dismissBtn) {
    try {
      if (sessionStorage.getItem('t2t_announcement_dismissed') === '1') {
        announcement.hidden = true;
      }
    } catch (_) {}
    dismissBtn.addEventListener('click', () => {
      announcement.hidden = true;
      try {
        sessionStorage.setItem('t2t_announcement_dismissed', '1');
      } catch (_) {}
    });
  }

  /* 2. Accessible Mobile Side Drawer (Close button + Backdrop + Escape) */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (menuBtn && drawer) {
    const closeBtn = drawer.querySelector('[data-menu-close]');
    const backdrop = document.createElement('div');
    backdrop.className = 'drawer-backdrop';
    backdrop.hidden = true;
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const setOpen = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
      backdrop.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open) {
        menuBtn.focus();
      }
    };

    menuBtn.addEventListener('click', () => {
      const next = menuBtn.getAttribute('aria-expanded') !== 'true';
      setOpen(next);
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', () => setOpen(false));
    }
    backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  /* 3. Pill-Tabbed Programme Showcase (WAI-ARIA + beforematch find-in-page sync) */
  document.querySelectorAll('[data-tabs]').forEach((container) => {
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    const panels = Array.from(container.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    const activate = (targetTab, moveFocus = false) => {
      tabs.forEach((tab, idx) => {
        const selected = tab === targetTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = panels[idx];
        if (panel) {
          if (selected) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', 'until-found');
          }
        }
      });
      if (typeof targetTab.scrollIntoView === 'function') {
        targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
      if (moveFocus) targetTab.focus();
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          activate(tabs[nextIdx], true);
        }
      });
    });

    panels.forEach((panel, idx) => {
      panel.addEventListener('beforematch', () => {
        if (tabs[idx]) activate(tabs[idx], false);
      });
    });
  });

  /* 4. Events Gallery Filter (Demo Structure) */
  const filterBtns = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const galleryItems = Array.from(document.querySelectorAll('[data-gallery-category]'));
  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-gallery-filter');
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        galleryItems.forEach((item) => {
          const itemCat = item.getAttribute('data-gallery-category');
          item.hidden = !(cat === 'all' || itemCat === cat);
        });
      });
    });
  }

  /* 5. Privacy-Enhanced Click-to-Load YouTube Iframes (youtube-nocookie.com) */
  const ytIdPattern = /^[a-zA-Z0-9_-]{11}$/;
  document.querySelectorAll('[data-youtube-facade]').forEach((facade) => {
    const playBtn = facade.querySelector('[data-youtube-play]');
    if (!playBtn) return;

    playBtn.addEventListener('click', () => {
      const videoId = facade.getAttribute('data-youtube-id') || '';
      const title = facade.getAttribute('data-youtube-title') || 'Together 2 Thrive YouTube video';

      if (ytIdPattern.test(videoId)) {
        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?rel=0&autoplay=1';
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        while (facade.firstChild) facade.removeChild(facade.firstChild);
        facade.appendChild(iframe);
      } else {
        /* Safe demo state before the YouTube channel video ID is plugged in */
        const box = document.createElement('div');
        box.className = 'video-demo-msg';

        const strong = document.createElement('strong');
        strong.textContent = 'YouTube Embed Ready (Client Preview)';

        const p = document.createElement('p');
        p.textContent = 'Once uploaded to the Together 2 Thrive YouTube channel, paste the 11-character video ID into data-youtube-id to stream here via youtube-nocookie.com.';

        box.appendChild(strong);
        box.appendChild(p);
        while (facade.firstChild) facade.removeChild(facade.firstChild);
        facade.appendChild(box);
      }
    });
  });
  /* 6. Hero Cross-Fade Slider (respects prefers-reduced-motion) */
  const heroSlider = document.querySelector('[data-hero-slider]');
  if (heroSlider) {
    const slides = Array.from(heroSlider.querySelectorAll('.hero__slide'));
    const dots = Array.from(heroSlider.querySelectorAll('[data-hero-dot]'));
    if (slides.length > 1) {
      let current = 0;
      let timer = null;
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const show = (index) => {
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
        dots.forEach((dot, i) => dot.setAttribute('aria-selected', String(i === current)));
      };

      const start = () => {
        if (reducedMotion || timer) return;
        timer = window.setInterval(() => show(current + 1), 5500);
      };

      const stop = () => {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      };

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
          stop();
          show(idx);
          start();
        });
      });

      heroSlider.addEventListener('mouseenter', stop);
      heroSlider.addEventListener('mouseleave', start);
      heroSlider.addEventListener('focusin', stop);
      heroSlider.addEventListener('focusout', start);
      start();
    }
  }
})();
