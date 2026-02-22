import { Routes } from '@angular/router';
import { SidenavComponent } from './sidenav/sidenav.component';
import { App } from './app';
import { ProjectsComponent } from './projects/projects';
import { Syntax } from './syntax/syntax';
import { Resume } from './resume/resume';
import { Contact } from './contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: SidenavComponent,
    children: [
      { path: 'home', component: App },
      {
        path: 'projects',
        component: ProjectsComponent,
        children: [
          { path: '', redirectTo: 'syntax', pathMatch: 'full' },
          { path: 'syntax', component: Syntax },
          { path: 'resume', component: Resume },
        ]
      },
      { path: 'resume', component: Resume },
      { path: 'contact', component: Contact },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  }
];
