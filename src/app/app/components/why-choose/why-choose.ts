import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose',
  imports: [],
  templateUrl: './why-choose.html',
  styleUrl: './why-choose.css',
})
export class WhyChoose {
  protected readonly points = [
    { icon: 'M12 2 14.8 8.2 21 9l-4.7 4.6 1.1 6.4L12 17.1 6.6 20l1.1-6.4L3 9l6.2-.8L12 2Z', title: 'Innovation-driven', text: 'We build using current best practices and forward-looking architecture.' },
    { icon: 'M4 14h3v6H4v-6Zm6-4h3v10h-3V10Zm6-6h3v16h-3V4Z', title: 'Scalable Solutions', text: 'Every project is engineered to grow in traffic, features, and integrations.' },
    { icon: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z', title: 'Fast Delivery', text: 'Lean execution model with high transparency and fast iteration loops.' },
    { icon: 'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-7 8a7 7 0 0 1 14 0H5Z', title: 'Client-focused', text: 'Close collaboration, clear communication, and outcome-first mindset.' },
    { icon: 'M12 2 4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3Zm0 5a3 3 0 0 1 3 3v1h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1v-1a3 3 0 0 1 3-3Z', title: 'Reliable Engineering', text: 'Stable codebases, testing discipline, and maintainable architecture.' },
    { icon: 'M4 12h6V6h4v6h6v4h-6v6h-4v-6H4v-4Z', title: 'Business Impact', text: 'We align every technical choice with measurable business value.' }
  ];

  tiltCard(event: MouseEvent): void {
    const card = event.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 8;
    const rotateX = (0.5 - py) * 8;
    card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
  }

  resetTilt(event: MouseEvent): void {
    const card = event.currentTarget as HTMLElement;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }
}
