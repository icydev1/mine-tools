import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  currentYear = signal(new Date().getFullYear());
  
  // Scrolls to top on route change
  onActivate() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}