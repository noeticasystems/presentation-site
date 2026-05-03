import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected isMenuOpen = false;
  protected isHidden = false;
  private lastScrollY = 0;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentY = window.scrollY;
    if (currentY < 80) {
      this.isHidden = false;
    } else {
      this.isHidden = currentY > this.lastScrollY;
    }
    this.lastScrollY = currentY;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(event: Event, id: string): void {
    event.preventDefault();
    this.isMenuOpen = false;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollTop(event: Event): void {
    event.preventDefault();
    this.isMenuOpen = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
