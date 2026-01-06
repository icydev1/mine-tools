import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-gst',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-4">GST Calculator</h2>
      
      <div class="flex flex-col md:flex-row gap-8">
        <!-- Inputs -->
        <div class="w-full md:w-1/3 space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-600 mb-1">Amount</label>
            <input type="number" [(ngModel)]="amount" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none">
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-600 mb-2">GST Rate (%)</label>
            <div class="grid grid-cols-5 gap-2">
              @for (r of rates; track r) {
                <button 
                  (click)="rate.set(r)"
                  [class.bg-teal-600]="rate() === r"
                  [class.text-white]="rate() === r"
                  [class.bg-slate-100]="rate() !== r"
                  [class.text-slate-600]="rate() !== r"
                  class="py-1 px-2 rounded text-sm font-medium transition-colors">
                  {{r}}%
                </button>
              }
            </div>
            <div class="mt-2 flex items-center gap-2">
               <input type="number" [(ngModel)]="rate" class="w-20 px-2 py-1 border rounded text-sm" placeholder="Custom">
               <span class="text-sm text-slate-500">% custom rate</span>
            </div>
          </div>

          <div>
             <label class="block text-sm font-medium text-slate-600 mb-2">Calculation Type</label>
             <div class="flex rounded-lg bg-slate-100 p-1">
               <button 
                 (click)="isExclusive.set(true)"
                 [class.bg-white]="isExclusive()"
                 [class.shadow-sm]="isExclusive()"
                 class="flex-1 py-1.5 rounded-md text-sm font-medium transition-all">
                 Exclusive (Add GST)
               </button>
               <button 
                 (click)="isExclusive.set(false)"
                 [class.bg-white]="!isExclusive()"
                 [class.shadow-sm]="!isExclusive()"
                 class="flex-1 py-1.5 rounded-md text-sm font-medium transition-all">
                 Inclusive (Remove GST)
               </button>
             </div>
          </div>
        </div>

        <!-- Results -->
        <div class="w-full md:w-2/3 bg-slate-50 p-6 rounded-lg">
           <div class="grid grid-cols-1 gap-4">
              <div class="flex justify-between items-center p-3 border-b border-slate-200">
                <span class="text-slate-500">Net Amount</span>
                <span class="text-xl font-semibold text-slate-800">{{ results().net | number:'1.2-2' }}</span>
              </div>
              <div class="flex justify-between items-center p-3 border-b border-slate-200">
                <span class="text-slate-500">GST Amount ({{rate()}}%)</span>
                <span class="text-xl font-semibold text-teal-600">{{ results().gst | number:'1.2-2' }}</span>
              </div>
              <div class="flex justify-between items-center p-3 bg-teal-50 rounded-lg">
                <span class="text-slate-700 font-medium">Total / Gross Amount</span>
                <span class="text-2xl font-bold text-teal-800">{{ results().gross | number:'1.2-2' }}</span>
              </div>
           </div>

           <div class="mt-6 text-xs text-slate-400">
             CGST: {{ results().gst / 2 | number:'1.2-2' }} | SGST: {{ results().gst / 2 | number:'1.2-2' }}
           </div>
        </div>
      </div>
    </div>
  `
})
export class GstCalculatorComponent {
  amount = signal(1000);
  rate = signal(18);
  isExclusive = signal(true);
  rates = [5, 12, 18, 28];

  results = computed(() => {
    const amt = this.amount();
    const r = this.rate();
    let net = 0;
    let gst = 0;
    let gross = 0;

    if (this.isExclusive()) {
      // Add GST
      net = amt;
      gst = (amt * r) / 100;
      gross = net + gst;
    } else {
      // Remove GST
      gross = amt;
      net = (amt * 100) / (100 + r);
      gst = gross - net;
    }

    return { net, gst, gross };
  });
}