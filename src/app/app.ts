import { Component, HostListener, signal } from '@angular/core';
import { Navbar } from './app/components/navbar/navbar';
import { Hero } from './app/components/hero/hero';
import { Services } from './app/components/services/services';
import { About } from './app/components/about/about';
import { Projects } from './app/components/projects/projects';
import { WhyChoose } from './app/components/why-choose/why-choose';
import { Contact } from './app/components/contact/contact';
import { Footer } from './app/components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Services, About, Projects, WhyChoose, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly mouseX = signal(50);
  protected readonly mouseY = signal(50);
  protected readonly introDone = signal(false);

  constructor() {
    setTimeout(() => this.introDone.set(true), 1800);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    this.mouseX.set((event.clientX / window.innerWidth) * 100);
    this.mouseY.set((event.clientY / window.innerHeight) * 100);
  }
}
