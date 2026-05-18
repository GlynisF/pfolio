import { Injectable } from '@angular/core';
import { wireframes, colors, typog, prototypes } from './syntax/image-service';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

export interface Icons {
  name: string;
  url?: string;
}

@Injectable({
  providedIn: 'root'
})
export class IconService {
  [x: string]: any;
  private icons: Icons[] = [];
  private wireframes: any[] = wireframes;
  private colors: any[] = colors;
  private typog: any[] = typog;
  private prototypes: any[] = prototypes;

  constructor(
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer
  ) {   // icon registration
    wireframes.forEach(img => {
      this.registerIconWithName(img.name, img.url);
    })

    colors.forEach(img => {
      this.registerIconWithName(img.name, img.url);
    })

    typog.forEach(img => {
      this.registerIconWithName(img.name, img.url)
    }) }

  /** Adds an icon to the local list (no registration) */
  addIcon(name: string, url?: string): void {
    this.icons.push({ name, url });
  }

  /** Registers one icon with Angular Material’s icon registry */
  registerIconWithName(name: string, url?: string, dir?: string): void {
    // Use default path if URL not specified
    const iconUrl = url || `/${dir}/${name}.svg`;

    this.iconRegistry.addSvgIcon(
      name,
      this.sanitizer.bypassSecurityTrustResourceUrl(iconUrl)
    );
    this.addIcon(name, iconUrl);
  }

  /** Registers a whole list of icons at once */
  registerIcons(iconList: any[]): void {
    iconList.forEach((icon) => {
      this.registerIconWithName(icon.name, icon.url);
    });
  }

  registerSVG(iconList: any[]): void {
    iconList.forEach((icon: {
      url: string; name: any;
    }) => {
      this.iconRegistry.addSvgIcon(icon.name, this.sanitizer.bypassSecurityTrustResourceUrl(icon.url));
      this.addIcon(icon.name, icon.url);
    })
  }

  /** Returns a read-only list of all registered icons */
  get iconList(): Icons[] {
    return [...this.icons];
  }

  get iconNames(): any {
    return this.iconRegistry.getNamedSvgIcon;
  }
}
