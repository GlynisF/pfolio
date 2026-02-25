import { AfterViewInit, Component } from '@angular/core';
import { MaterialCompsModule } from '../materialcomps/materialcomps.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [MaterialCompsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements AfterViewInit {
  ngAfterViewInit(): void {
    init();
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