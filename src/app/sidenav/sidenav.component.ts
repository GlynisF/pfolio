import { AfterContentInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ComponentFactoryResolver, ComponentRef, computed, ContentChild, contentChild, createComponent, ElementRef, EnvironmentInjector, EventEmitter, inject, Input, input, InputSignal, OnChanges, OnInit, Output, Signal, signal, SimpleChange, SimpleChanges, TemplateRef, Type, ViewChild, ViewContainerRef, WritableSignal } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe, NgComponentOutlet } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { from, Observable, Subscribable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { ActivatedRoute, isActive, provideRouter, Router, RouterLink, RouterLinkActive, RouterOutlet, RouterModule } from '@angular/router';
import { Syntax } from '../syntax/syntax';
import { MaterialComponents } from '../materialcomps/materialcomps.module';
import { Resume } from '../resume/resume';
import { CommonModule } from '@angular/common';
import { NgTemplateOutlet } from '@angular/common';
import { MatMenuModule } from "@angular/material/menu";
import { MatIconRegistry } from '@angular/material/icon'


import { take } from 'rxjs/operators'; // Add this to your imports
import { App } from '../app';




@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.scss',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    AsyncPipe,
    RouterLink,
    MaterialComponents,
    RouterModule,
    CommonModule,
    MatMenuModule,
    
    
  ],
  standalone: true


})
export class SidenavComponent implements OnInit {

  // breakpoint observer
  private breakpointObserever = inject(BreakpointObserver);
  private cdr = inject(ChangeDetectorRef);
  // router
  private router = inject(Router);
  private vcr = inject(ViewContainerRef);

  currentComponent!: Type<any>;


  // is active
  isActive: boolean = false;
  resume: any;
  contact: any;
  isExpanded: boolean = true;


  isFlipped: InputSignal<boolean> = input(false);

  @Output() btnValue: WritableSignal<string> = signal('');
  @Output() currentId: WritableSignal<number> = signal(0);
  @Output() id = new EventEmitter<any>

  isHandset$: Observable<Boolean> | undefined;
  index: number = 0;

  links: any[] = [{ name: 'home', id: 1 }, { name: 'projects', id: 2 }, { name: 'resume', id: 3 }, { name: 'contact', id: 4 }];

  fixedInViewport: boolean = true;
  fixedTopGap: number | string = 0;
  fixedBottomGap: number | string = 0;

  profileComponent = computed(() => (this.isFlipped() ? TemplateRef : null))



  /**-------NG INIT-------- */
  ngOnInit(): void {
    this.isHandset$ = this.breakpointObserever.observe(Breakpoints.Handset)
      .pipe(
        map(result => result.matches),
        shareReplay()
      );
  }

  ngAfterViewInit() {
    this.navlinkHoverStyle();
  } 

  getActiveRoute(link: { name: string; id: number }) {
    // Use signals directly if they are properties, don't use @Output decorator with them
    this.btnValue.set(link.name);
    this.currentId.set(link.id);
    this.router.navigate([link.name.toLowerCase()]);
    this.cdr.markForCheck;
  }

  closeIfMobile(drawer: any) {
    this.isHandset$?.pipe(take(1)).subscribe(isMobile => {
      if (isMobile) drawer.close();
    });
  }

  expandProjects(event: Event) {
    event.stopImmediatePropagation();
    this.isExpanded = !this.isExpanded;
  }

  navlinkHoverStyle() {
    let navBtns = document.querySelectorAll<Element>('nav-link') as NodeListOf<Element>;


    if (navBtns.length > 0) {
      navBtns.forEach(btn => {
        let btnElement = btn as HTMLElement;
        
        btnElement.addEventListener('onmouseover', () => {
          btnElement.style.fontWeight = '900'});

        btnElement.addEventListener('mouseleave', () => {btnElement.style.fontWeight = '600'});
      })
    }

  }


}














