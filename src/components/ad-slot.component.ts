import { Component, input, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-ad-slot',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'ad-container w-full my-6 ' + className()" [style.height]="height()">
      @if (slot()) {
        <!-- Live AdSense Unit -->
        <ins class="adsbygoogle"
             style="display:block; width: 100%; height: 100%;"
             data-ad-client="ca-pub-6579069313751727"
             [attr.data-ad-slot]="slot()"
             [attr.data-ad-format]="format()"
             [attr.data-full-width-responsive]="responsive()">
        </ins>
      } @else {
        <!-- Fallback Placeholder (Shows when no slot ID is provided) -->
        <div class="w-full h-full bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center relative overflow-hidden print:hidden">
          <div class="absolute inset-0 opacity-30" style="background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 20px 20px;"></div>
          <div class="z-10 flex flex-col items-center justify-center text-center p-4">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 border px-2 py-0.5 rounded border-slate-300">Advertisement</span>
            <p class="text-slate-400 text-xs font-medium">Google AdSense</p>
          </div>
        </div>
      }
    </div>
  `
})
export class AdSlotComponent implements AfterViewInit {
  // Inputs matching the React Props
  slot = input<string>(''); // The Ad Slot ID (Required for live ads)
  format = input('auto'); // auto, fluid, rectangle, etc.
  responsive = input(true);
  
  // Styling Inputs
  height = input('auto');
  className = input('');

  private platformId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    // Only execute AdSense push in the browser and if a slot ID exists
    if (isPlatformBrowser(this.platformId) && this.slot()) {
      try {
        (window as any).adsbygoogle = (window as any).adsbygoogle || [];
        (window as any).adsbygoogle.push({});
      } catch (err) {
        console.error('AdSense error:', err);
      }
    }
  }
}