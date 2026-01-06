import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-sip',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-4">SIP Calculator</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="space-y-6">
          <div>
            <div class="flex justify-between mb-1">
               <label class="text-sm font-medium text-slate-600">Monthly Investment</label>
               <span class="text-sm font-bold text-blue-600">{{ monthlyInv() | number }}</span>
            </div>
            <input type="range" [(ngModel)]="monthlyInv" min="500" max="100000" step="500" class="w-full accent-blue-600">
          </div>

          <div>
             <div class="flex justify-between mb-1">
               <label class="text-sm font-medium text-slate-600">Expected Return Rate (p.a)</label>
               <span class="text-sm font-bold text-blue-600">{{ rate() }}%</span>
            </div>
            <input type="range" [(ngModel)]="rate" min="1" max="30" step="0.5" class="w-full accent-blue-600">
          </div>

          <div>
             <div class="flex justify-between mb-1">
               <label class="text-sm font-medium text-slate-600">Time Period (Years)</label>
               <span class="text-sm font-bold text-blue-600">{{ years() }} Yr</span>
            </div>
            <input type="range" [(ngModel)]="years" min="1" max="40" step="1" class="w-full accent-blue-600">
          </div>
        </div>

        <div class="bg-blue-50 p-6 rounded-lg flex flex-col justify-center items-center text-center">
           <div class="mb-4">
             <div class="text-sm text-slate-500 mb-1">Invested Amount</div>
             <div class="text-xl font-semibold text-slate-700">{{ investedAmount() | number }}</div>
           </div>
           
           <div class="mb-4">
             <div class="text-sm text-slate-500 mb-1">Est. Returns</div>
             <div class="text-xl font-semibold text-green-600">+{{ estimatedReturns() | number }}</div>
           </div>

           <div class="pt-4 border-t border-blue-200 w-full">
             <div class="text-sm text-slate-500 mb-1">Total Value</div>
             <div class="text-3xl font-bold text-blue-800">{{ totalValue() | number:'1.0-0' }}</div>
           </div>
        </div>
      </div>
    </div>
  `
})
export class SipCalculatorComponent {
  monthlyInv = signal(5000);
  rate = signal(12);
  years = signal(10);

  investedAmount = computed(() => this.monthlyInv() * this.years() * 12);
  
  totalValue = computed(() => {
    const P = this.monthlyInv();
    const i = this.rate() / 100 / 12;
    const n = this.years() * 12;
    
    // SIP Formula: P × ({[1 + i]^n - 1} / i) × (1 + i)
    return P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  });

  estimatedReturns = computed(() => this.totalValue() - this.investedAmount());
}