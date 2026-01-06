import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiService } from '../services/ai.service';

@Component({
  selector: 'app-calculator-emi',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-4">EMI Calculator</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Inputs -->
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-600 mb-1">Loan Amount</label>
            <div class="relative">
              <span class="absolute left-3 top-2 text-slate-400">$</span>
              <input type="number" [(ngModel)]="amount" min="0" class="w-full pl-8 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Amount">
            </div>
            <input type="range" [(ngModel)]="amount" min="1000" max="1000000" step="1000" class="w-full mt-2 accent-indigo-600">
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-600 mb-1">Interest Rate (%)</label>
            <input type="number" [(ngModel)]="rate" min="0" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Rate">
            <input type="range" [(ngModel)]="rate" min="0.1" max="30" step="0.1" class="w-full mt-2 accent-indigo-600">
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-600 mb-1">Tenure (Years)</label>
            <input type="number" [(ngModel)]="years" min="0" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Years">
            <input type="range" [(ngModel)]="years" min="1" max="30" step="1" class="w-full mt-2 accent-indigo-600">
          </div>
        </div>

        <!-- Results -->
        <div class="col-span-1 md:col-span-2 bg-slate-50 p-6 rounded-lg flex flex-col justify-center">
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="bg-white p-4 rounded shadow-sm">
              <div class="text-xs text-slate-500 uppercase tracking-wide">Monthly EMI</div>
              <div class="text-2xl font-bold text-indigo-600">{{ emi() | number:'1.0-0' }}</div>
            </div>
            <div class="bg-white p-4 rounded shadow-sm">
              <div class="text-xs text-slate-500 uppercase tracking-wide">Total Interest</div>
              <div class="text-2xl font-bold text-orange-500">{{ totalInterest() | number:'1.0-0' }}</div>
            </div>
            <div class="bg-white p-4 rounded shadow-sm col-span-2">
              <div class="text-xs text-slate-500 uppercase tracking-wide">Total Payable</div>
              <div class="text-2xl font-bold text-slate-800">{{ totalPayment() | number:'1.0-0' }}</div>
            </div>
          </div>

          <!-- Simple Bar Chart -->
          <div class="h-6 w-full bg-slate-200 rounded-full overflow-hidden flex">
            <div class="bg-indigo-500 h-full transition-all duration-500" [style.width.%]="principalPercentage()"></div>
            <div class="bg-orange-400 h-full transition-all duration-500" [style.width.%]="interestPercentage()"></div>
          </div>
          <div class="flex justify-between text-xs text-slate-500 mt-2">
            <div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-indigo-500"></span> Principal ({{principalPercentage() | number:'1.0-0'}}%)</div>
            <div class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-orange-400"></span> Interest ({{interestPercentage() | number:'1.0-0'}}%)</div>
          </div>

          <!-- AI Advisor -->
           <div class="mt-6 pt-6 border-t border-slate-200">
            <button (click)="getAdvice()" [disabled]="isLoading()" class="text-sm text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-2">
              <span class="text-lg">✨</span> Ask AI: Is this a good loan offer?
            </button>
            @if (isLoading()) {
              <div class="mt-2 text-sm text-slate-500 animate-pulse">Thinking...</div>
            }
            @if (advice()) {
              <div class="mt-3 text-sm bg-indigo-50 text-indigo-900 p-3 rounded-lg border border-indigo-100">
                {{ advice() }}
              </div>
            }
           </div>
        </div>
      </div>
    </div>
  `
})
export class EmiCalculatorComponent {
  amount = signal(50000);
  rate = signal(9.5);
  years = signal(5);
  
  advice = signal('');
  isLoading = signal(false);
  private aiService = inject(AiService);

  emi = computed(() => {
    const P = this.amount() || 0;
    const rVal = this.rate() || 0;
    const yVal = this.years() || 0;

    if (P <= 0 || yVal <= 0) return 0;

    const r = rVal / 12 / 100;
    const n = yVal * 12;
    
    if (r === 0) return P / n;
    
    const result = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return isFinite(result) ? result : 0;
  });

  totalPayment = computed(() => this.emi() * (this.years() || 0) * 12);
  totalInterest = computed(() => {
    const pay = this.totalPayment();
    const amt = this.amount() || 0;
    return pay > amt ? pay - amt : 0;
  });

  principalPercentage = computed(() => {
    const total = this.totalPayment();
    if (total === 0) return 0;
    return ((this.amount() || 0) / total) * 100;
  });

  interestPercentage = computed(() => {
    const total = this.totalPayment();
    if (total === 0) return 0;
    return (this.totalInterest() / total) * 100;
  });

  async getAdvice() {
    this.isLoading.set(true);
    const context = `Loan Amount: ${this.amount()}, Interest Rate: ${this.rate()}%, Tenure: ${this.years()} years, Monthly EMI: ${Math.round(this.emi())}, Total Interest: ${Math.round(this.totalInterest())}`;
    const result = await this.aiService.askAdvisor('Evaluate this loan scenario for a middle-class individual.', context);
    this.advice.set(result);
    this.isLoading.set(false);
  }
}