import { AfterViewInit, Component, ElementRef, inject, NgZone, OnInit, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { MaterialCompsModule } from '../materialcomps/materialcomps.module';
import { MatChipsModule } from '@angular/material/chips';
import { IconService } from '../icon-service';
import { MatIconModule } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { OverlayModule } from '@angular/cdk/overlay';
import { Draggable } from 'gsap/Draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { InertiaPlugin } from 'gsap/all';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';

//prototypes
export const prototypes: any[] = [{ name: 'homepage', url: 'projectImages/proto/homepage.svg', label: 'My Membership (Homepage)', class: 'proto-svg' },
{ name: 'search_classes', url: 'projectImages/proto/search_classes.svg', label: 'Search Classes', class: 'proto-svg' },
{ name: 'select_class', url: 'projectImages/proto/select_class.svg', label: 'Select Class', class: 'proto-svg' },
{ name: 'class_details', url: 'projectImages/proto/class_details.svg', label: 'Class Details', class: 'proto-svg' },
{ name: 'enrollment_confirmation', url: 'projectImages/proto/enrollment_confirmation.svg', label: 'Signup Confirmation', class: 'proto-svg' },
{ name: 'confirm_date', url: 'projectImages/proto/confirm_date.svg', label: 'Select Date', class: 'calendar proto-svg' },
{ name: 'enrollment', url: 'projectImages/proto/enrollment.svg', label: 'Confirm Details', class: 'confirm_details proto-svg' }
];

//gsap register plugin
gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, ScrollSmoother, Draggable, InertiaPlugin);

@Component({
  selector: 'app-syntax',
  imports: [MaterialCompsModule, OverlayModule, MatIconModule, MatGridListModule, MatMenuModule, MatChipsModule],
  templateUrl: './syntax.html',
  styleUrl: './syntax.scss',
})
export class Syntax implements OnInit, AfterViewInit {

  iconService = inject(IconService);
  isHover = signal(false);

  currentIndex = 0;
  heroIndex = 0;
  itemHeight = 0;
  itemWidth = 0;
  touchStartX = 0;
  touchEndX = 0;

  dir = 'projectImages';
  proto = 'proto';

  wireframes: any[] = [];
  heroImages: any[] = [];
  prototypes: any[] = [];
  typog: any[] = [];
  colors: any[] = [];

  modalOpen = false;

  selectedProto: any = null;

  activeDesignView: 'color' | 'type' = 'color';


  private ctx: gsap.Context | null = null;
  private loop: any;
  private smoother!: ScrollSmoother;




  tl!: gsap.core.Tween;


  @ViewChildren('heroImg') heroImgs!: QueryList<ElementRef<HTMLImageElement>>;
  @ViewChild('zoomResult') zoomResult!: ElementRef<HTMLElement>;
  @ViewChild('zoomImage', { static: false }) zoomImage!: ElementRef<HTMLElement>;
  @ViewChild('zoomLens', { static: false }) zoomLens!: ElementRef<HTMLDivElement>;
  // Smooth scroll wrapper/content
  @ViewChild('smoothWrapper', { static: true }) smoothWrapper!: ElementRef;
  @ViewChild('smoothContent', { static: true }) smoothContent!: ElementRef;

  // Horizontal galleries
  @ViewChildren('horizGallery') horizGalleries!: QueryList<ElementRef>;
  // Wireframe scroll
  @ViewChild('scroller', { static: true }) scroller!: ElementRef<HTMLElement>;
  private isScrolling = false;
  private scrollDuration = 450;

  private scroll(direction: number): void {
    if (this.isScrolling) return;

    const viewport = this.scroller.nativeElement;
    const slides = viewport.children.length;

    this.currentIndex = Math.max(
      0,
      Math.min(this.currentIndex + direction, slides - 1)
    );

    this.isScrolling = true;

    viewport.scrollTo({
      left: (this.currentIndex * viewport.clientWidth) - 900,
      behavior: 'smooth'
    });

    setTimeout(() => {
      this.isScrolling = false;
    }, this.scrollDuration);
  }


  onPrevWf() { this.scroll(-1); }
  onNextWf() { this.scroll(1); }

  onWheel(event: WheelEvent) {
    event.preventDefault();
    this.scroll(Math.sign(event.deltaY));
  }



  constructor(private sanitizer: DomSanitizer, private ngZone: NgZone) {
    this.iconService.registerIconWithName('concentric', 'concentric.svg', 'aesthetic');
    this.iconService.registerIconWithName('atomic 1', 'atomic 1.svg', 'aesthetic');
    this.iconService.registerIconWithName('homepage_wf', this.dir + '/wireframes/homepage.svg');
    this.iconService.registerIconWithName('search_wf', this.dir + '/wireframes/search_classes.svg');
    this.iconService.registerIconWithName('select_wf', this.dir + '/wireframes/select_class.svg');
    this.iconService.registerIconWithName('confirm_wf', this.dir + '/wireframes/Confirmation.svg');
    this.iconService.registerIconWithName('wf_spread', this.dir + '/wireframes/wf_spread.svg');
    this.iconService.registerIconWithName('moodboard1', this.dir + '/moodboard1.svg');
    this.iconService.registerIconWithName('moodboard2', this.dir + '/moodboard2.svg');





    this.colors.push(
      { name: "primary", url: this.dir + "/designSys/primary.svg" },
      { name: "secondary", url: this.dir + "/designSys/secondary.svg" },
      { name: "teritary", url: this.dir + "/designSys/teritary.svg" },
      { name: "light", url: this.dir + "/designSys/light.svg" },
      { name: "error", url: this.dir + "/designSys/error.svg" },
      { name: "success", url: this.dir + "/designSys/success.svg" },
      { name: "neutral", url: this.dir + "/designSys/neutral.svg" },
      { name: "gradient", url: this.dir + "/designSys/gradient.svg" },
    )

    this.typog.push(
      { name: "headers", url: this.dir + "/designSys/typog/headers.svg", class: "typog1 typog-icon", },
      { name: "header2", url: this.dir + "/designSys/typog/header2.svg", class: "typog2 typog-icon" },
      { name: "header3", url: this.dir + "/designSys/typog/header3.svg", class: "typog3 typog-icon", },
      { name: "subtitle", url: this.dir + "/designSys/typog/subtitle.svg", class: "typog4 typog-icon" },
      { name: "body", url: this.dir + "/designSys/typog/body.svg", class: "typog5 typog-icon" },
      { name: "bold", url: this.dir + "/designSys/typog/bold.svg", class: "typog6 typog-icon" },
      { name: "small", url: this.dir + "/designSys/typog/small.svg", class: "typog7 typog-icon" },
      { name: "button", url: this.dir + "/designSys/typog/button.svg", class: "typog8 typog-icon" },
      { name: "links", url: this.dir + "/designSys/typog/links.svg", class: "typog9 typog-icon" }
    );

    //wireframes
    this.wireframes.push(
      // { name: 'wf_spread', img: sanitizer.bypassSecurityTrustResourceUrl(this.dir + '/wireframes/wf_spread.svg'), class: 'active frame_1 frame', divClass: 'box', label: "Syntax Gym wireframes" },
      { name: 'homepage_wf', url: this.dir + '/wireframes/homepage.svg', class: 'frame_2 frame', divClass: 'box', label: "Homepage" },
      { name: 'search_wf', url: this.dir + '/wireframes/search_classes.svg', class: 'frame_3 frame', divClass: 'box', label: "Search Classes" },
      { name: 'select_wf', url: this.dir + '/wireframes/select_class.svg', class: 'frame_4 frame', divClass: 'box', label: "Select Class" },
      { name: 'confirm_wf', url: this.dir + '/wireframes/confirmation.svg', class: 'frame_5 frame', divClass: 'box final', label: "Signup Confirmation" }
    );
    //hero images
    this.heroImages.push(
      { src: this.dir + '/hero_main.jpg', class: 'hero_img' },
      { src: this.dir + '/heroWeight.jpg', class: 'hero_img' },
      { src: this.dir + '/hero_swim.jpg', class: 'hero_img' },
      { src: this.dir + '/hero_yoga.jpg', class: 'hero_img' }
    );
    //prototypes
    this.prototypes.push(
      { name: 'homepage', url: this.dir + '/proto/homepage.svg', label: 'My Membership (Homepage)', id: 'homepage-proto' },
      { name: 'search_classes', url: this.dir + '/proto/search_classes.svg', label: 'Search Classes', id: 'search-proto' },
      { name: 'select_class', url: this.dir + '/proto/select_class.svg', label: 'Select Class', id: 'select-proto' },
      { name: 'class_details', url: this.dir + '/proto/class_details.svg', label: 'Class Details', id: 'details-proto' },
      { name: 'enrollment_confirmation', url: this.dir + '/proto/enrollment_confirmation.svg', label: 'Signup Confirmation', id: 'enroll-confirm-proto' },
      { name: 'confirm_date', url: this.dir + '/proto/confirm_date.svg', label: 'Select Date', id: 'calendar' },
      { name: 'enrollment', url: this.dir + '/proto/enrollment.svg', label: 'Confirm Details', id: 'confirm-details-proto' }
    );


    // icon registration
    this.wireframes.forEach(img => {
      this.iconService.registerIconWithName(img.name, img.url);
    })

    this.colors.forEach(img => {
      this.iconService.registerIconWithName(img.name, img.url);
    })

    this.typog.forEach(img => {
      this.iconService.registerIconWithName(img.name, img.url)
    })
  }



  // init
  ngOnInit(): void {
    this.attachScripts();
    this.showFooter();

  }
  //after view init
  ngAfterViewInit(): void {
    this.switchHeroImage();
    this.scrollProto();
    this.switchImage();
    this.horizontalGallery();

  }

  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  handleSwipe() {
    const swipeDistance = this.touchStartX - this.touchEndX;

    if (swipeDistance > 50 && this.currentIndex < this.wireframes.length - 1) {
      this.currentIndex++;
    }

    if (swipeDistance < -50 && this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  initCarousel() {
    // gsap.set(this.carouselTrack.nativeElement, { x: 0 });
  }


  initZoom() {
    const img = this.zoomImage.nativeElement;
    const lens = this.zoomLens.nativeElement;
    const result = this.zoomResult.nativeElement;

    // Make sure lens is visible and sized
    lens.style.width = '150px';
    lens.style.height = '150px';
    lens.style.opacity = '0.4';
    lens.style.background = 'rgba(255,255,255,0.2)';

    const cx = result.offsetWidth / lens.offsetWidth;
    const cy = result.offsetHeight / lens.offsetHeight;

    result.style.backgroundImage = `url(${this.selectedProto.url})`;
    result.style.backgroundSize = `${img.clientWidth * cx}px ${img.clientHeight * cy}px`;

    const moveLens = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      const pos = this.getCursorPos(e, img);
      let x = pos.x - lens.offsetWidth / 2;
      let y = pos.y - lens.offsetHeight / 2;

      if (x > img.clientWidth - lens.offsetWidth) x = img.clientWidth - lens.offsetWidth;
      if (x < 0) x = 0;
      if (y > img.clientHeight - lens.offsetHeight) y = img.clientHeight - lens.offsetHeight;
      if (y < 0) y = 0;

      lens.style.left = x + 'px';
      lens.style.top = y + 'px';

      result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
    };

    img.addEventListener('mousemove', moveLens);
    lens.addEventListener('mousemove', moveLens);
    img.addEventListener('touchmove', moveLens);
    lens.addEventListener('touchmove', moveLens);
  }

  getCursorPos(e: MouseEvent | TouchEvent, img: HTMLElement) {
    const a = img.getBoundingClientRect();
    const pageX = e instanceof MouseEvent ? e.pageX : e.touches[0].pageX;
    const pageY = e instanceof MouseEvent ? e.pageY : e.touches[0].pageY;
    return {
      x: pageX - a.left - window.pageXOffset,
      y: pageY - a.top - window.pageYOffset
    };
  }

  switchDesignView(view: 'color' | 'type') {
    this.activeDesignView = view;
  }

  /**WIREFRAME SWIPE LOGIC */


  handleWheel(event: WheelEvent): void {
    // 2. Stop the page from scrolling vertically
    event.preventDefault();

    // 3. Dynamically get the image width (includes padding/margins if needed)
    // const moveDistance = this.imageElement.nativeElement.offsetWidth;

    // 4. Determine direction: deltaY > 0 is scroll down (move right), deltaY < 0 is scroll up (move left)
    // const direction = Math.sign(event.deltaY);

    // 5. Execute the horizontal scroll
    // this.scroller.nativeElement.scrollBy({
    // left: direction * moveDistance,
    //behavior: 'smooth'
    //});
  }








  /**PROTOTYPE SWIPE LOGIC + FULL SCREEN LOGIC */

  horizontalGallery() {
    let scrollContainer = document.querySelector(".gallery") as HTMLElement;
    let img = document.querySelector(".img-wrap") as HTMLElement | null;
    let backBtn = document.getElementById("backBtn");
    let nextBtn = document.getElementById("nextBtn");

    scrollContainer?.addEventListener("wheel", (evt: Event | any) => {
      evt?.preventDefault();
      scrollContainer.scrollLeft += evt?.deltaY;
    })

    nextBtn?.addEventListener("click", () => {
      scrollContainer!.scrollLeft += 1000;
      scrollContainer.style.scrollBehavior = 'smooth';
    })

    backBtn?.addEventListener("click", () => {
      scrollContainer.style.scrollBehavior = 'smooth';
      scrollContainer!.scrollLeft -= 1000;
    })


  }

  fullscreenProto(index: number) {
    this.modalOpen = true;
    this.selectedProto = this.prototypes[index];
    let fs = document.querySelector(".modal-fullscreen") as HTMLElement;
    document.addEventListener("keydown", (event) => {
      // Note that "F" is case-sensitive (uppercase):
      if (event.key === "Enter" || event.key === "F" || event.key === 'Esc') {
        // Check if we're in fullscreen mode
        if (document.fullscreenElement) {
          document.exitFullscreen();
          return;
        }
        // Otherwise enter fullscreen mode
        fs.requestFullscreen().catch((err) => {
          console.error(`Error enabling fullscreen: ${err.message}`);
        });
      }
    });
  }


  next() {
    let scrollContainer = document.querySelector(".gallery") as HTMLElement;
    const totalItems = scrollContainer.children.length;
    if (this.currentIndex < totalItems - 1) {
      this.currentIndex++;
      scrollContainer!.scrollLeft += 1000;
    }
  }

  prev() {
    let scrollContainer = document.querySelector(".gallery") as HTMLElement;
    if (this.currentIndex > 0) {
      this.currentIndex--;
      scrollContainer!.scrollLeft -= 1000;
    }
  }


  prevModal() {
    if (!this.selectedProto) return;
    const index = this.prototypes.indexOf(this.selectedProto);
    const prevIndex = (index - 1 + this.prototypes.length) % this.prototypes.length;
    this.selectedProto = this.prototypes[prevIndex];
    setTimeout(() => this.initZoom(), 50); // re-init zoom on new image
  }

  nextModal() {
    if (!this.selectedProto) return;
    const index = this.prototypes.indexOf(this.selectedProto);
    const nextIndex = (index + 1) % this.prototypes.length;
    this.selectedProto = this.prototypes[nextIndex];
    setTimeout(() => this.initZoom(), 50); // re-init zoom on new image
  }



  openModal(index: number) {
    this.selectedProto = this.prototypes[index];
    this.modalOpen = true;

    setTimeout(() => {
      const modal = document.getElementById('modal-show') as HTMLElement;

      if (!modal) {
        console.error("modal-show element not found");
        return;
      }

      modal?.requestFullscreen().catch(err => {
        console.error("Error enabling fullscreen:", err);
        const container = document.querySelector('.gallery');
        if (container) container.scrollLeft = 0;
      }), 50
    })
  }



  closeModal() {
    this.modalOpen = false;
    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }
    setTimeout(() => { this.selectedProto = null; }, 200);
  }



  scaleWireframe() {
    const frames = document.getElementsByClassName('frame-svg') as unknown as HTMLCollection;
    const activeFrame = document.getElementsByClassName('frame-active') as unknown as HTMLCollection;
    for (const frame of frames) {
      frame.addEventListener('mouseover', () => {
        console.log('entering');
        frame.classList.add('frame-active');
        this.isHover.set(true);
        const activeFrame = document.getElementsByClassName('frame-active');
        for (const active of activeFrame) {
          active.addEventListener('mouseleave', () => {
            console.log('leaving');
            active.classList.remove('frame-active');
            this.isHover.set(false);


          })
        }
      })
    }

    for (const active of activeFrame) {
      active.addEventListener('mouseout', () => {
        console.log('leaving');
        active.classList.remove('frame-active');
        this.isHover.set(false);
      })
    }
  }

  attachScripts() {
    const body = document.getElementById('body');
    let head = document.getElementById('head');
    const script = document.createElement('script');
    let gsapCSS = document.createElement('link');

    script.src = "/app/syntax/gsap.js";
    script.type = 'javascript';

    gsapCSS.href = '/app/syntax/gsap.scss';
    gsapCSS.rel = 'stylesheet';

    if (body) {
      body.insertAdjacentElement('beforeend', script);
    }
    if (head) {
      head.insertAdjacentElement('beforeend', gsapCSS);
    }
  }

  switchImage() {
    // const firstItem = this.scrollContainer.nativeElement.querySelector('.snap-item-x');
    // this.itemHeight = firstItem.offsetWidth;      // ← horizontal
  }

  switchHeroImage() {
    const images: HTMLElement[] = this.heroImgs?.toArray().map(el => el.nativeElement) ?? [];

    if (images.length < 2) return;

    gsap.set(images, { opacity: 0 });
    gsap.set(images[0], { opacity: 1 });

    const cycleImages = () => {
      const current = images[this.heroIndex];
      const nextIndex = (this.heroIndex + 1) % images.length;
      const next = images[nextIndex];

      gsap.to(current, { opacity: 0, duration: 3, ease: 'power2.inOut' });
      gsap.to(next, { opacity: 1, duration: 3, ease: 'power2.inOut' });

      this.heroIndex = nextIndex;

      gsap.delayedCall(6, cycleImages);
    };

    cycleImages();
  }

  scrollProto(): void {

    gsap.utils.toArray<HTMLElement>(".slideText").forEach(text => {

      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          scroller: text.closest(".horizSlider"),
          horizontal: true,
          trigger: text.closest(".slide"),
          start: "left right",
          end: "left left",
          scrub: true
        }
      })
        .fromTo(text, { x: 250 }, { x: -250 }, 0)
        .from(text.nextElementSibling, { scale: 0.8 }, 0)
    });

  }

  showFooter() {
    const footer = document.getElementById('footer') as HTMLElement;
    const panel3 = document.getElementById('panel_3');


    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && footer) {
          footer.style.display = 'none !important';
          footer.style.visibility = 'collapse';
          console.log('Element is in view!');

        } else {
          console.log('Element is out of view!');
          footer.style.display = 'flex';

        }
      });
    });


    if (panel3) {
      observer.observe(panel3);
    }


  }

  designScroll() {

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 2,
      normalizeScroll: true,
      ignoreMobileResize: true,

    });

    //Horizontal Scroll Galleries
    if (document.getElementById("portfolio")) {
      const horizontalSections = gsap.utils.toArray(".horiz-gallery-wrapper");

      horizontalSections.forEach(function (sec: any, i) {
        const pinWrap = sec.querySelector(".horiz-gallery-strip") as HTMLElement;

        let pinWrapWidth: number;
        let horizontalScrollLength: number;

        function refresh() {
          pinWrapWidth = pinWrap.scrollWidth;
          horizontalScrollLength = pinWrapWidth - window.innerWidth;
        }

        refresh();
        // Pinning and horizontal scrolling
        gsap.to(pinWrap, {
          scrollTrigger: {
            scrub: true,
            trigger: sec,
            pin: sec,
            start: "center center",
            end: () => `+=${pinWrapWidth}`,
            invalidateOnRefresh: true
          },
          x: () => -horizontalScrollLength,
          ease: "none"
        });

        ScrollTrigger.addEventListener("refreshInit", refresh);
      });
    }

  }
  designSysScroller() {
    this.ngZone.runOutsideAngular(() => {

      if (this.smoother) {
        this.smoother.kill();
        ScrollTrigger.getAll().forEach(t => t.kill());
      }

      this.smoother = ScrollSmoother.create({
        wrapper: this.smoothWrapper.nativeElement,
        content: this.smoothContent.nativeElement,
        smooth: 2,
        normalizeScroll: true,
        ignoreMobileResize: true,

      });

      this.horizGalleries.forEach((galleryRef) => {
        const section = galleryRef.nativeElement;
        const strip = section.querySelector('.horiz-gallery-strip') as HTMLElement;

        let stripWidth = 0;
        let scrollLength = 0;

        const refresh = () => {
          stripWidth = strip.scrollWidth;
          scrollLength = stripWidth - window.innerWidth;
        };

        refresh();

        gsap.to(strip, {
          x: () => -scrollLength,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: section,
            pinType: 'transform',
            scrub: true,
            start: 'center center',
            end: () => `+=${stripWidth}`,
            invalidateOnRefresh: true
          }
        });

        ScrollTrigger.addEventListener('refreshInit', refresh);
      });

      ScrollTrigger.refresh();
    });
  }
}





