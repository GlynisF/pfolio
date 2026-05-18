import { Component, computed, input, Input, InputSignal, TemplateRef } from '@angular/core';
import { MaterialCompsModule } from "../materialcomps/materialcomps.module";

@Component({
  selector: 'app-flip-card',
  imports: [MaterialCompsModule],
  templateUrl: './flip-card.html',
  styleUrl: './flip-card.scss',
})
export class FlipCard {
  isFlipped: InputSignal<boolean> = input(false);
  

  profileComponent = computed(() => (this.isFlipped() ? TemplateRef : null))
}


