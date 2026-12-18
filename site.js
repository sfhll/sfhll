  (function(){
    var menu = document.getElementById('m');
    var btn  = document.querySelector('.menu-btn');
    function close(){
      menu.classList.remove('open');
      if(btn) btn.setAttribute('aria-expanded', 'false');
    }
    document.querySelectorAll('nav a').forEach(function(a){ a.addEventListener('click', close); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });
    document.addEventListener('click', function(e){
      if(!menu.classList.contains('open')) return;
      if(menu.contains(e.target) || (btn && btn.contains(e.target))) return;
      close();
    });
  })();

  (function(){
    function flip(s){ return s.split('').reverse().join(''); }
    document.querySelectorAll('.mail').forEach(function(a){
      var m = flip(a.getAttribute('data-u')) + '@' + flip(a.getAttribute('data-d'));
      a.href = 'mailto:' + m;
      a.textContent = m;
    });
  })();

  (function(){
    var header = document.querySelector('header');
    function sync(){ document.documentElement.style.setProperty('--header-h', (header.offsetHeight + 6) + 'px'); }
    sync();
    if(window.ResizeObserver) new ResizeObserver(sync).observe(header);
  })();


class HeroSlider extends HTMLElement {
    connectedCallback() {
        if (this.dots) {
            return;
        }
        this.slides = Array.from(this.querySelectorAll('.hero-slide'));
        if (this.slides.length < 2) {
            return;
        }

        this.dots = document.createElement('div');
        this.dots.className = 'hero-dots';
        this.dots.setAttribute('role', 'group');
        this.dots.setAttribute('aria-label', 'Choisir la diapositive');
        this.slides.forEach((slide, index) => {
            slide.setAttribute('aria-label', (index + 1) + ' sur ' + this.slides.length);
            this.dots.append(this.createDot(slide, index));
        });
        this.append(this.dots);

        this.onLinkClick = (event) => this.showLinkedSlide(event.target.closest('a[href^="#"]'));
        document.addEventListener('click', this.onLinkClick);

        const hashIndex = this.findSlideIndex(location.hash);
        const activeIndex = this.slides.findIndex((slide) => slide.classList.contains('is-active'));
        this.show(hashIndex > -1 ? hashIndex : Math.max(activeIndex, 0));
    }

    disconnectedCallback() {
        document.removeEventListener('click', this.onLinkClick);
    }

    show(index) {
        this.slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === index;
            slide.classList.toggle('is-active', isActive);
            slide.inert = isActive === false;
            this.dots.children[slideIndex].ariaCurrent = isActive ? 'true' : null;
        });
    }

    createDot(slide, index) {
        const dot = document.createElement('button');
        const label = document.createElement('span');
        dot.type = 'button';
        dot.className = 'hero-dot';
        if (slide.id) {
            dot.setAttribute('aria-controls', slide.id);
        }
        label.className = 'sr';
        label.textContent = 'Diapositive ' + (index + 1) + (slide.dataset.label ? ' : ' + slide.dataset.label : '');
        dot.append(label);
        dot.addEventListener('click', () => this.show(index));

        return dot;
    }

    showLinkedSlide(link) {
        const index = this.findSlideIndex(link?.getAttribute('href'));
        if (index === -1) {
            return;
        }
        this.show(index);
    }

    findSlideIndex(hash) {
        return this.slides.findIndex((slide) => slide.id !== '' && '#' + slide.id === hash);
    }
}

if (customElements.get('hero-slider') === undefined) {
    customElements.define('hero-slider', HeroSlider);
}
