import { Component, Input } from '@angular/core';
import { MaterialCompsModule } from "../materialcomps/materialcomps.module";

@Component({
  selector: 'app-flip-card',
  imports: [MaterialCompsModule],
  templateUrl: './flip-card.html',
  styleUrl: './flip-card.scss',
})
export class FlipCard {
  @Input() frontTitle: string = 'Front Side';
  @Input() backDescription: string = '';
  @Input({ required: true }) imageUrl!: string; // Mandatory input
}


