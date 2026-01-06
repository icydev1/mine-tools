import { Component, input, signal, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tool } from '../data';
import { SeoStaticService } from '../services/seo-static.service';

@Component({
  selector: 'app-seo-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mt-12 border-t border-slate-200 pt-10">
      
      @if (generatedContent()) {
        <div class="prose prose-slate max-w-none">
          <div [innerHTML]="generatedContent()"></div>
        </div>
      }

      @if (!generatedContent()) {
        <div class="text-center py-8 text-slate-500">
           Loading content...
        </div>
      }
    </div>
  `
})
export class SeoContentComponent {
  tool = input<Tool>();
  generatedContent = signal('');
  private seoService = inject(SeoStaticService);

  constructor() {
    effect(() => {
      const t = this.tool();
      if (t) {
        // Instant generation without async/await
        const content = this.seoService.generateContent(t);
        this.generatedContent.set(content);
      }
    });
  }
}