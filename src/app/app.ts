import { Component, signal, ViewChild, ViewContainerRef, WritableSignal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { SidenavComponent } from './sidenav/sidenav.component';
import { Syntax } from './syntax/syntax';
import { Resume } from './resume/resume';
import { MaterialCompsModule } from "./materialcomps/materialcomps.module";

@Component({
  selector: 'app-root',
  imports: [RouterModule, RouterOutlet, MaterialCompsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Home | G.Fisher');

}
