import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly projects = [
    { title: 'NeuraFlow Dashboard', text: 'AI workflow analytics platform for operational teams.' },
    { title: 'Pulse Commerce UI', text: 'Modern ecommerce portal with conversion-first interactions.' },
    { title: 'Atlas Service Mesh', text: 'Microservice orchestration and observability toolkit.' },
    { title: 'Astra CRM', text: 'Sales automation platform with customizable pipelines.' },
    { title: 'Zenith Portal', text: 'Client self-service workspace and support integrations.' },
    { title: 'Orbit Data API', text: 'Secure API layer for unified cross-system data access.' }
  ];

  tiltCard(event: MouseEvent): void {
    const card = event.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;
    card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
  }

  resetTilt(event: MouseEvent): void {
    const card = event.currentTarget as HTMLElement;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }
}
