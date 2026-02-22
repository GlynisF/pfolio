import { Component, signal, ViewChild, ViewContainerRef, WritableSignal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { SidenavComponent } from './sidenav/sidenav.component';
import { Syntax } from './syntax/syntax';
import { Resume } from './resume/resume';

@Component({
  selector: 'app-root',
  imports: [RouterModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Home | G.Fisher');

}
