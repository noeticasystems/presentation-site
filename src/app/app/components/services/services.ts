import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  protected readonly services = [
    {
      icon: 'M4 12h4v8H4v-8Zm6-6h4v14h-4V6Zm6 3h4v11h-4V9Z',
      title: 'Automation Solutions',
      text: 'Workflow automation, integrations, and smart process pipelines that reduce manual operations.'
    },
    {
      icon: 'M4 5h16v14H4V5Zm2 2v10h12V7H6Zm2 2h8v2H8V9Zm0 4h5v2H8v-2Z',
      title: 'Web Development',
      text: 'High-performance web platforms with modern UX, responsive architecture, and robust engineering.'
    },
    {
      icon: 'M7 4h10l3 3v13H4V7l3-3Zm0 2-1 1v11h12V7l-1-1H7Zm1 3h8v2H8V9Zm0 4h8v2H8v-2Z',
      title: 'Software Development',
      text: 'Custom software tailored to your operations, business logic, and long-term scalability goals.'
    },
    {
      icon: 'M7 4h6v4H7V4Zm0 12h6v4H7v-4Zm8-6h6v4h-6v-4ZM3 10h6v4H3v-4Zm6-1h6V7h2v4h-2v2H9v-2H7V9h2Zm4 6h2v2h-2v-2Z',
      title: 'Microservices',
      text: 'Resilient service-oriented systems designed for speed, fault isolation, and independent deployment.'
    }
  ];

  tiltCard(event: MouseEvent): void {
    const card = event.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;
    card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
  }

  resetTilt(event: MouseEvent): void {
    const card = event.currentTarget as HTMLElement;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }
}
