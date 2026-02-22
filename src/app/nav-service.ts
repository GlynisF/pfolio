import { inject, Injectable, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root',
})
export class NavService implements OnDestroy, OnInit {
  private isNavOpen = false;

  ngOnInit(): void {
    // Initialize navigation state if needed
  }

  toggleNav(): void {
    this.isNavOpen = !this.isNavOpen;
  }

  closeNav(): void {
    this.isNavOpen = false;
  }

  openNav(): void {
    this.isNavOpen = true;
  }

  getNavState(): boolean {
    return this.isNavOpen;
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
    this.closeNav();
  }
  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }

  private router = inject(Router);



}
