import { Component, input, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TOOLS_DATA, Tool } from '../data';
import { AdSlotComponent } from './ad-slot.component';
import { SeoContentComponent } from './seo-content.component';

// Import all calculators
import { EmiCalculatorComponent } from './calculator-emi.component';
import { GstCalculatorComponent } from './calculator-gst.component';
import { SipCalculatorComponent } from './calculator-sip.component';
import { CalculatorMathComponent } from './calculator-math.component';
import { CalculatorHealthComponent } from './calculator-health.component';
import { CalculatorDateComponent } from './calculator-date.component';
import { CalculatorBusinessComponent } from './calculator-business.component';
import { CalculatorConverterComponent } from './calculator-converter.component';
import { CalculatorFinanceExtraComponent } from './calculator-finance-extra.component';
import { ToolsDevComponent } from './tools-dev.component';

@Component({
  selector: 'app-tool-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AdSlotComponent,
    SeoContentComponent,
    EmiCalculatorComponent,
    GstCalculatorComponent,
    SipCalculatorComponent,
    CalculatorMathComponent,
    CalculatorHealthComponent,
    CalculatorDateComponent,
    CalculatorBusinessComponent,
    CalculatorConverterComponent,
    CalculatorFinanceExtraComponent,
    ToolsDevComponent
  ],
  template: `
    <div class="max-w-5xl mx-auto animate-fade-in-up">
      
      <!-- Ad Slot: Tool Top -->
      <app-ad-slot slot="2488073633" format="horizontal" height="90px" />

      <!-- Breadcrumb -->
      <nav class="flex items-center text-sm mb-8" aria-label="Breadcrumb">
         <a routerLink="/" class="flex items-center gap-1 text-slate-500 hover:text-indigo-600 transition-colors">
           <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
           </svg>
           Back
         </a>
         <span class="mx-3 text-slate-300">/</span>
         <span class="text-slate-500">{{ tool()?.category }}</span>
         <span class="mx-3 text-slate-300">/</span>
         <span class="font-semibold text-slate-900">{{ tool()?.name }}</span>
      </nav>

      @if (tool()) {
        <div class="mb-10 text-center md:text-left">
           <h1 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">{{ tool()?.name }}</h1>
           <p class="text-lg text-slate-600 max-w-2xl">{{ tool()?.description }}</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div class="lg:col-span-2">
              <!-- Dynamically load calculator based on ID -->
              @switch (tool()?.id) {
                @case ('emi') { <app-calculator-emi /> }
                @case ('gst') { <app-calculator-gst /> }
                @case ('sip') { <app-calculator-sip /> }
                @case ('simple-interest') { <app-calculator-math type="simple-interest" [title]="tool()?.name || ''" /> }
                
                @case ('salary') { <app-calculator-finance-extra type="salary" [title]="tool()?.name || ''" /> }
                @case ('fd-calc') { <app-calculator-finance-extra type="fd-calc" [title]="tool()?.name || ''" /> }
                @case ('loan-eligibility') { <app-calculator-finance-extra type="loan-eligibility" [title]="tool()?.name || ''" /> }
                @case ('compound-interest') { <app-calculator-finance-extra type="compound-interest" [title]="tool()?.name || ''" /> }
                @case ('tip') { <app-calculator-finance-extra type="tip" [title]="tool()?.name || ''" /> }

                @case ('percentage') { <app-calculator-math type="percentage" [title]="tool()?.name || ''" /> }
                @case ('discount') { <app-calculator-math type="discount" [title]="tool()?.name || ''" /> }
                @case ('average') { <app-calculator-math type="average" [title]="tool()?.name || ''" /> }
                @case ('fraction') { <app-calculator-math type="fraction" [title]="tool()?.name || ''" /> }
                @case ('random-number') { <app-calculator-math type="random-number" [title]="tool()?.name || ''" /> }

                @case ('bmi') { <app-calculator-health type="bmi" [title]="tool()?.name || ''" /> }
                @case ('water') { <app-calculator-health type="water" [title]="tool()?.name || ''" /> }
                @case ('calorie') { <app-calculator-health type="calorie" [title]="tool()?.name || ''" /> }
                @case ('pregnancy') { <app-calculator-health type="pregnancy" [title]="tool()?.name || ''" /> }
                @case ('ideal-weight') { <app-calculator-health type="ideal-weight" [title]="tool()?.name || ''" /> }

                @case ('age') { <app-calculator-date type="age" [title]="tool()?.name || ''" /> }
                @case ('date-diff') { <app-calculator-date type="date-diff" [title]="tool()?.name || ''" /> }
                @case ('business-days') { <app-calculator-date type="business-days" [title]="tool()?.name || ''" /> }
                @case ('timezone') { <app-calculator-date type="timezone" [title]="tool()?.name || ''" /> }
                @case ('pomodoro') { <app-calculator-date type="pomodoro" [title]="tool()?.name || ''" /> }
                @case ('stopwatch') { <app-calculator-date type="stopwatch" [title]="tool()?.name || ''" /> }

                @case ('roi') { <app-calculator-business type="roi" [title]="tool()?.name || ''" /> }
                @case ('margin') { <app-calculator-business type="margin" [title]="tool()?.name || ''" /> }
                @case ('markup') { <app-calculator-business type="markup" [title]="tool()?.name || ''" /> }
                @case ('break-even') { <app-calculator-business type="break-even" [title]="tool()?.name || ''" /> }
                @case ('vat') { <app-calculator-business type="vat" [title]="tool()?.name || ''" /> }
                @case ('invoice') { <app-calculator-business type="invoice" [title]="tool()?.name || ''" /> }

                @case ('unit-converter') { <app-calculator-converter type="unit-converter" [title]="tool()?.name || ''" /> }
                @case ('data-unit') { <app-calculator-converter type="data-unit" [title]="tool()?.name || ''" /> }
                @case ('mileage') { <app-calculator-converter type="mileage" [title]="tool()?.name || ''" /> }

                @case ('password') { <app-tools-dev type="password" [title]="tool()?.name || ''" /> }
                @case ('slug') { <app-tools-dev type="slug" [title]="tool()?.name || ''" /> }
                @case ('meta-tag') { <app-tools-dev type="meta-tag" [title]="tool()?.name || ''" /> }
                @case ('qr') { <app-tools-dev type="qr" [title]="tool()?.name || ''" /> }
                @case ('word-counter') { <app-tools-dev type="word-counter" [title]="tool()?.name || ''" /> }
                @case ('lorem-ipsum') { <app-tools-dev type="lorem-ipsum" [title]="tool()?.name || ''" /> }
                @case ('aspect-ratio') { <app-tools-dev type="aspect-ratio" [title]="tool()?.name || ''" /> }
                @case ('color-converter') { <app-tools-dev type="color-converter" [title]="tool()?.name || ''" /> }
                @case ('case-converter') { <app-tools-dev type="case-converter" [title]="tool()?.name || ''" /> }
                @case ('json-formatter') { <app-tools-dev type="json-formatter" [title]="tool()?.name || ''" /> }
                @case ('uuid-generator') { <app-tools-dev type="uuid-generator" [title]="tool()?.name || ''" /> }

                @default {
                   @if (!tool()?.implemented) {
                      <div class="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-10 text-center shadow-sm">
                         <div class="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 text-3xl">🛠️</div>
                         <h3 class="text-2xl font-bold text-slate-900 mb-3">Calculator Coming Soon</h3>
                         <p class="text-slate-600 max-w-md mx-auto leading-relaxed">
                           We are currently building the interactive interface for this tool. 
                           Check back soon!
                         </p>
                      </div>
                   }
                }
              }

              <!-- Ad Slot: Before SEO Content -->
              <app-ad-slot slot="2488073633" format="horizontal" height="90px" />

              <app-seo-content [tool]="tool()!" />

              <!-- Similar Tools -->
              @if (relatedTools().length > 0) {
                 <div class="mt-16">
                    <div class="flex items-center gap-3 mb-6">
                       <h3 class="text-xl font-bold text-slate-800">Similar Tools in {{ tool()?.category }}</h3>
                       <div class="h-px flex-1 bg-slate-200"></div>
                    </div>
                    
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                       @for (t of relatedTools(); track t.id) {
                          <a 
                             [routerLink]="[t.slug]"
                             class="bg-white p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:shadow-md transition-all cursor-pointer group block">
                             <div class="font-semibold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">{{ t.name }}</div>
                             <p class="text-xs text-slate-500 line-clamp-2">{{ t.description }}</p>
                          </a>
                       }
                    </div>
                 </div>
              }
           </div>

           <!-- Sidebar -->
           <div class="lg:col-span-1 space-y-6">
              <div class="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                 <h3 class="font-bold text-slate-900 mb-4">About this Tool</h3>
                 <p class="text-sm text-slate-600 leading-relaxed mb-4">
                   Use the {{ tool()?.name }} to quickly calculate results. 
                 </p>
                 <div class="flex flex-wrap gap-2">
                   <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                     {{ tool()?.category }}
                   </span>
                   <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Free</span>
                   <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Online</span>
                 </div>
              </div>
              
              <app-ad-slot slot="2488073633" format="rectangle" height="250px" />

              <div class="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                 <h3 class="font-bold mb-2">Need more tools?</h3>
                 <p class="text-xs text-indigo-100 mb-4">Check out our complete suite of 30+ free calculators.</p>
                 <a routerLink="/" class="block text-center w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
                    View All Tools
                 </a>
              </div>

              <app-ad-slot slot="2488073633" format="auto" height="600px" />
           </div>
        </div>
        
        <app-ad-slot slot="2488073633" format="horizontal" height="100px" />
      } @else {
         <div class="py-20 text-center">
            <p class="text-slate-500">Tool not found.</p>
            <a routerLink="/" class="text-indigo-600 hover:underline mt-4 inline-block">Go Home</a>
         </div>
      }
    </div>
  `
})
export class ToolDetailComponent {
  slug = input<string>();
  
  // Use computed to find the tool when the slug param changes
  tool = computed(() => {
    const s = this.slug();
    if (!s) return null;
    // Data has '/slug', router gives 'slug'
    return TOOLS_DATA.find(t => t.slug === '/' + s || t.slug === s);
  });

  relatedTools = computed(() => {
    const current = this.tool();
    if (!current) return [];
    return TOOLS_DATA
      .filter(t => t.category === current.category && t.id !== current.id)
      .slice(0, 4);
  });
}