import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AdSlotComponent } from './ad-slot.component';
import { TOOLS_DATA, CATEGORIES, Tool } from '../data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AdSlotComponent],
  template: `
    <div class="space-y-16 animate-fade-in">
      
      <!-- Ad Slot: Top Leaderboard -->
      <app-ad-slot slot="2488073633" format="horizontal" height="100px" />

      <!-- Hero Section -->
      <div class="relative text-center max-w-3xl mx-auto py-8">
         <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-200/30 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
         
         <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
           The <span class="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Smartest Way</span> to Calculate & Plan.
         </h1>
         <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
           A suite of powerful, SEO-ready calculators for Finance, Health, and Business.
         </p>

         <!-- Search Bar (Mobile/Desktop embedded in Hero) -->
         <div class="max-w-md mx-auto relative group">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              placeholder="Search 30+ calculators..." 
              class="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-full leading-5 bg-white shadow-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all">
         </div>
      </div>

      <!-- Ad Slot: After Hero -->
      <app-ad-slot slot="2488073633" format="horizontal" height="90px" />

      @for (group of groupedTools(); track group.category; let i = $index) {
        <section class="scroll-mt-24">
          <div class="flex items-center gap-3 mb-6">
             <h2 class="text-2xl font-bold text-slate-800">{{ group.category }}</h2>
             <div class="h-px flex-1 bg-slate-200"></div>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            @for (tool of group.tools; track tool.id; let j = $index) {
              <!-- Ad Card Injection -->
              @if ( (group.category === 'Finance' && j === 3) || (group.category === 'SEO & Dev' && j === 4) ) {
                 <div class="col-span-1 sm:col-span-2 lg:col-span-1 min-h-[200px]">
                    <app-ad-slot slot="2488073633" format="rectangle" height="100%" className="h-full" />
                 </div>
              }

              <a 
                [routerLink]="[tool.slug]"
                class="group relative bg-white rounded-2xl p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 hover:border-indigo-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden block">
                
                <div class="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-violet-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                <div class="relative z-10">
                  <div class="flex justify-between items-start mb-4">
                    <div class="w-10 h-10 rounded-xl flex items-center justify-center 
                      {{ group.category === 'Finance' ? 'bg-emerald-100 text-emerald-600' : '' }}
                      {{ group.category === 'Math' ? 'bg-blue-100 text-blue-600' : '' }}
                      {{ group.category === 'Health' ? 'bg-rose-100 text-rose-600' : '' }}
                      {{ group.category === 'Date & Time' ? 'bg-amber-100 text-amber-600' : '' }}
                      {{ group.category === 'Business' ? 'bg-slate-100 text-slate-600' : '' }}
                      {{ group.category === 'Converters' ? 'bg-cyan-100 text-cyan-600' : '' }}
                      {{ group.category === 'SEO & Dev' ? 'bg-violet-100 text-violet-600' : '' }}
                    ">
                       <span class="text-lg font-bold">{{ tool.name.charAt(0) }}</span>
                    </div>

                    @if (tool.priority === 'High') {
                      <span class="inline-flex items-center px-2 py-1 rounded-md bg-amber-50 border border-amber-100 text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                        Popular
                      </span>
                    }
                  </div>
                  
                  <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{{ tool.name }}</h3>
                  <p class="text-sm text-slate-500 leading-relaxed">{{ tool.description }}</p>
                  
                  <div class="mt-4 pt-4 border-t border-slate-50 flex items-center text-xs font-medium text-slate-400 group-hover:text-indigo-500 transition-colors">
                    <span class="flex-1">
                      {{ tool.implemented ? 'Ready to use' : 'Strategy Available' }}
                    </span>
                    <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </a>
            }
          </div>
          
          <app-ad-slot slot="2488073633" format="horizontal" height="100px" />
        </section>
      }

      @if (groupedTools().length === 0) {
        <div class="flex flex-col items-center justify-center py-20 text-center">
          <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400 text-2xl">?</div>
          <h3 class="text-lg font-semibold text-slate-900 mb-2">No tools found</h3>
          <p class="text-slate-500">We couldn't find any calculators matching "{{ searchQuery() }}"</p>
          <button (click)="searchQuery.set('')" class="mt-6 text-indigo-600 font-medium hover:text-indigo-700 hover:underline">Clear Search</button>
        </div>
      }
      
      <app-ad-slot slot="2488073633" format="auto" height="150px" />
    </div>
  `
})
export class HomeComponent {
  tools = signal<Tool[]>(TOOLS_DATA);
  categories = signal<string[]>(CATEGORIES);
  searchQuery = signal('');

  groupedTools = computed(() => {
    const q = this.searchQuery().toLowerCase();
    const all = this.tools().filter(t => 
      t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    );
    
    const groups: { category: string, tools: Tool[] }[] = [];
    this.categories().forEach(cat => {
      const catTools = all.filter(t => t.category === cat);
      if (catTools.length > 0) {
        groups.push({ category: cat, tools: catTools });
      }
    });
    return groups;
  });
}