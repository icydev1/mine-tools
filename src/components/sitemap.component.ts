import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TOOLS_DATA, CATEGORIES } from '../data';
import { AdSlotComponent } from './ad-slot.component';

@Component({
  selector: 'app-sitemap',
  standalone: true,
  imports: [CommonModule, RouterLink, AdSlotComponent],
  template: `
    <div class="max-w-4xl mx-auto py-12 px-4 animate-fade-in">
      
      <app-ad-slot slot="2488073633" format="horizontal" height="90px" />

      <!-- Breadcrumb / Back -->
      <nav class="flex items-center text-sm mb-8" aria-label="Breadcrumb">
        <a routerLink="/" class="flex items-center gap-1 text-slate-500 hover:text-indigo-600 transition-colors">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </a>
        <span class="mx-3 text-slate-300">/</span>
        <span class="font-semibold text-slate-900">Sitemap</span>
      </nav>

      <div class="mb-10 text-center md:text-left">
        <h1 class="text-3xl font-bold text-slate-900 mb-3">Sitemap</h1>
        <p class="text-slate-600">Complete index of all calculators and utility tools available on Mine Tools.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        @for (cat of categories; track cat) {
          <div class="space-y-4">
            <h2 class="text-xl font-bold text-indigo-700 border-b border-indigo-100 pb-2">{{ cat }}</h2>
            <ul class="space-y-2">
              @for (tool of getTools(cat); track tool.id) {
                <li>
                  <!-- Use [routerLink] with the slug (Tool slug has '/' prefix in data) -->
                  <a [routerLink]="[tool.slug]" class="text-slate-600 hover:text-indigo-600 hover:underline transition-colors block py-1 flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    {{ tool.name }}
                  </a>
                </li>
              }
            </ul>
          </div>
        }
      </div>

      <!-- XML Sitemap Generator Section -->
      <div class="mt-16 p-6 bg-slate-50 rounded-xl border border-slate-200">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
           <div>
             <h3 class="text-lg font-bold text-slate-800">XML Sitemap</h3>
             <p class="text-sm text-slate-500">
               Generated dynamically for <span class="font-mono text-indigo-600">https://minetools.himalayancoders.com</span>
             </p>
           </div>
           <button (click)="copyXml()" class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2">
             <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
             Copy XML
           </button>
        </div>
        
        <div class="relative">
          <textarea readonly class="w-full h-48 p-4 font-mono text-xs border rounded-lg bg-white text-slate-600 focus:outline-none resize-none shadow-inner" [value]="xmlContent()"></textarea>
        </div>
        <p class="text-xs text-slate-400 mt-2">
          Uses clean URLs (PathLocationStrategy) for better SEO.
        </p>
      </div>
      
      <app-ad-slot slot="2488073633" format="horizontal" height="100px" />
    </div>
  `
})
export class SitemapComponent {
  categories = CATEGORIES;
  
  getTools(cat: string) {
    return TOOLS_DATA.filter(t => t.category === cat);
  }

  xmlContent = computed(() => {
    const baseUrl = 'https://minetools.himalayancoders.com';
    const date = new Date().toISOString().split('T')[0];
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    
    // Home
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}/</loc>\n`;
    xml += `    <lastmod>${date}</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>1.0</priority>\n`;
    xml += `  </url>\n`;

    // Tools
    TOOLS_DATA.forEach(tool => {
       // Strip leading slash if present for cleaner concatenation if needed
       // tool.slug is like '/emi-calculator'
       const url = `${baseUrl}${tool.slug}`;
       
       xml += `  <url>\n`;
       xml += `    <loc>${url}</loc>\n`;
       xml += `    <lastmod>${date}</lastmod>\n`;
       xml += `    <changefreq>weekly</changefreq>\n`;
       xml += `    <priority>${tool.priority === 'High' ? '0.9' : '0.8'}</priority>\n`;
       xml += `  </url>\n`;
    });

    xml += `</urlset>`;
    return xml;
  });

  copyXml() {
    navigator.clipboard.writeText(this.xmlContent());
  }
}