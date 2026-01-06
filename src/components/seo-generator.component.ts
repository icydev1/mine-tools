import { Component, input, signal, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tool } from '../data';
import { AiService } from '../services/ai.service';

@Component({
  selector: 'app-seo-generator',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-xl shadow-lg border border-purple-100 overflow-hidden">
      <div class="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
        <h3 class="text-xl font-bold flex items-center gap-2">
          <span>🚀</span> SEO Strategy Generator
        </h3>
        <p class="text-purple-100 text-sm mt-1">
          Generate optimized content for <span class="font-semibold">{{ tool()?.name }}</span>
        </p>
      </div>
      
      <div class="p-6">
        @if (!generatedContent()) {
          <div class="text-center py-8">
            <p class="text-slate-600 mb-4">
              This tool isn't built yet, but you can generate a complete SEO content strategy for it instantly.
            </p>
            <button 
              (click)="generate()" 
              [disabled]="isGenerating()"
              class="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 px-6 rounded-lg shadow transition-all flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed">
              @if (isGenerating()) {
                <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Generating...
              } @else {
                <span>✨</span> Generate SEO Pack
              }
            </button>
          </div>
        } @else {
          <div class="prose prose-purple max-w-none text-slate-700">
            <div [innerHTML]="generatedContent()"></div>
          </div>
          <div class="mt-6 flex justify-end">
             <button (click)="generatedContent.set('')" class="text-sm text-slate-500 hover:text-purple-600">Clear</button>
          </div>
        }
      </div>
    </div>
  `
})
export class SeoGeneratorComponent {
  tool = input<Tool>();
  isGenerating = signal(false);
  generatedContent = signal('');
  private aiService = inject(AiService);

  // Clear content when tool changes
  constructor() {
    effect(() => {
        this.tool(); // track dependency
        this.generatedContent.set('');
    });
  }

  async generate() {
    const t = this.tool();
    if (!t) return;
    
    this.isGenerating.set(true);
    const content = await this.aiService.generateSeoStrategy(t);
    this.generatedContent.set(content);
    this.isGenerating.set(false);
  }
}