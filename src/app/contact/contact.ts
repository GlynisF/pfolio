import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { wireframes, colors, prototypes, typog } from '../syntax/image-service';
import { MaterialCompsModule } from '../materialcomps/materialcomps.module';
import { CommonModule } from '@angular/common';
import { IconService } from '../icon-service';
import { inject } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';


@Component({
  selector: 'app-contact',
  imports: [MaterialCompsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements AfterViewInit {

  wf: any[] = wireframes;
  colors: any[] = colors;
  proto: any[] = prototypes;
  typog: any[] = typog;

  isFullScreen: boolean = false;
  isFlipped: boolean = false;

  iconService = inject(IconService);
  mr = inject(MatIconRegistry);

  @ViewChild('flipCard', { static: true }) flipCard!: ElementRef;

ngOnInit() {
 
}

  ngAfterViewInit(): void {
    init();
    this.exitFullScreen();
    this.flipListener();

  }

  exitFullScreen() {
    const fs = document.querySelector('fullscreen');

    if(fs) {
      this.isFullScreen = true;
      console.log(this.isFullScreen)
    } else {
      this.isFullScreen = false;
      console.log(this.isFullScreen)
    }
  }

  cardInit() {
    const isFlippedSelector = document.querySelector('.is-flipped') as HTMLElement;
    const isFsSelector = document.querySelector('.fullscreen') as HTMLElement;

   

  }

   onCardClick() {
    if(this.isFlipped) {
      this.flipCard.nativeElement.classList.add('is-flipped') as HTMLDivElement;
      this.flipCard.nativeElement.classList.add('fullscreen') as HTMLDivElement;
    } else {
      this.flipCard.nativeElement.classList.remove('is-flipped') as HTMLDivElement;
      this.flipCard.nativeElement.classList.remove('fullscreen') as HTMLDivElement;
      
    }
  }

  flipListener(){
    const qs = document.querySelector('.flip-front') as HTMLDivElement;
    this.flipCard.nativeElement.addEventListener('click', ()  => {
       
        if (this.flipCard.nativeElement.classList.contains('fullscreen')) {
          this.isFlipped = true;
          document.body.style.overflow = 'hidden';
          qs.style.visibility = 'none';
        } else {
          this.isFlipped = false;
          document.body.style.overflow = 'auto';
          qs.style.visibility = 'visible';
        }
      
    })
  
  



    if (this.isFlipped) {
      this.flipCard.nativeElement.classList.add('is-flipped');
      this.flipCard.nativeElement.classList.add('fullscreen');
      console.log(this.isFlipped);
    } else {
      this.flipCard.nativeElement.classList.remove('is-flipped');
      this.flipCard.nativeElement.classList.remove('fullscreen');
    }
 
}
}

function init() {
  // Add this script to your HTML file, linking it to your card elements
  const cards = document.querySelectorAll('.flip-card');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
      card.classList.toggle('fullscreen');
      // You might also need to manage body overflow if you have multiple cards
      if (card.classList.contains('fullscreen')) {
        document.body.style.overflow = 'hidden';
            
      } else {

        document.body.style.overflow = 'auto';
      }
    });
  });
}