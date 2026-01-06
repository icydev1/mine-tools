import { Component, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-finance-extra',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      <!-- Salary Calculator -->
      @if (type() === 'salary') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Gross Monthly Salary</label>
               <input type="number" [(ngModel)]="salaryGross" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Income Tax Rate (%)</label>
               <input type="number" [(ngModel)]="salaryTax" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Other Deductions (PF/Insurance)</label>
               <input type="number" [(ngModel)]="salaryDeductions" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none">
             </div>
          </div>
          
          <div class="bg-green-50 p-6 rounded-lg text-center">
            <div class="text-sm text-slate-500 mb-1">Net Take-Home Pay</div>
            <div class="text-3xl font-bold text-green-700">{{ salaryResult().net | number:'1.0-0' }}</div>
            <div class="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600 border-t border-green-200 pt-3">
               <div>Gross: {{salaryGross() | number}}</div>
               <div>Total Deductions: {{salaryResult().totalDed | number}}</div>
            </div>
          </div>
        </div>
      }

      <!-- FD Calculator -->
      @if (type() === 'fd-calc') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Investment Amount</label>
               <input type="number" [(ngModel)]="fdPrincipal" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Interest Rate (% p.a)</label>
               <input type="number" [(ngModel)]="fdRate" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Tenure (Years)</label>
               <input type="number" [(ngModel)]="fdYears" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
             </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
             <div class="bg-blue-50 p-4 rounded-lg">
                <div class="text-xs text-slate-500 uppercase tracking-wide">Maturity Amount</div>
                <div class="text-2xl font-bold text-blue-800">{{ fdResult().maturity | number:'1.0-0' }}</div>
             </div>
             <div class="bg-white border border-slate-100 p-4 rounded-lg shadow-sm">
                <div class="text-xs text-slate-500 uppercase tracking-wide">Total Interest</div>
                <div class="text-2xl font-bold text-green-600">{{ fdResult().interest | number:'1.0-0' }}</div>
             </div>
          </div>
          <p class="text-xs text-slate-400 italic">*Calculated using quarterly compounding.</p>
        </div>
      }

      <!-- Compound Interest Calculator -->
      @if (type() === 'compound-interest') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Principal Amount</label>
               <input type="number" [(ngModel)]="ciPrincipal" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Annual Interest Rate (%)</label>
               <input type="number" [(ngModel)]="ciRate" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Time Period (Years)</label>
               <input type="number" [(ngModel)]="ciYears" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Compounding Frequency</label>
               <select [(ngModel)]="ciFrequency" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white">
                 <option [value]="1">Annually (1/yr)</option>
                 <option [value]="2">Half-Yearly (2/yr)</option>
                 <option [value]="4">Quarterly (4/yr)</option>
                 <option [value]="12">Monthly (12/yr)</option>
               </select>
             </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
             <div class="bg-indigo-50 p-4 rounded-lg">
                <div class="text-xs text-slate-500 uppercase tracking-wide">Total Amount</div>
                <div class="text-2xl font-bold text-indigo-800">{{ ciResult().amount | number:'1.2-2' }}</div>
             </div>
             <div class="bg-white border border-slate-100 p-4 rounded-lg shadow-sm">
                <div class="text-xs text-slate-500 uppercase tracking-wide">Interest Earned</div>
                <div class="text-2xl font-bold text-green-600">{{ ciResult().interest | number:'1.2-2' }}</div>
             </div>
          </div>
        </div>
      }

      <!-- Loan Eligibility Calculator -->
      @if (type() === 'loan-eligibility') {
        <div class="space-y-6">
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Gross Monthly Income</label>
               <input type="number" [(ngModel)]="eligIncome" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Existing Monthly EMIs</label>
               <input type="number" [(ngModel)]="eligExpenses" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Loan Interest Rate (%)</label>
               <input type="number" [(ngModel)]="eligRate" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Desired Tenure (Years)</label>
               <input type="number" [(ngModel)]="eligYears" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
           </div>

           <div class="bg-indigo-50 p-6 rounded-lg text-center">
             <div class="text-sm text-slate-500 mb-1">Max Loan Eligibility</div>
             <div class="text-4xl font-bold text-indigo-700">{{ eligResult() | number:'1.0-0' }}</div>
             <div class="mt-2 text-sm text-indigo-600 opacity-80">
                Based on 50% FOIR (Fixed Obligation to Income Ratio)
             </div>
           </div>
        </div>
      }

      <!-- Tip Calculator -->
      @if (type() === 'tip') {
        <div class="space-y-6">
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Bill Amount</label>
               <input type="number" [(ngModel)]="tipBill" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Tip Percentage (%)</label>
               <div class="flex items-center gap-2">
                 <button (click)="tipPercent.set(10)" [class]="tipPercent()===10 ? 'bg-orange-500 text-white' : 'bg-slate-100'" class="px-3 py-2 rounded-lg text-sm transition-colors">10%</button>
                 <button (click)="tipPercent.set(15)" [class]="tipPercent()===15 ? 'bg-orange-500 text-white' : 'bg-slate-100'" class="px-3 py-2 rounded-lg text-sm transition-colors">15%</button>
                 <button (click)="tipPercent.set(20)" [class]="tipPercent()===20 ? 'bg-orange-500 text-white' : 'bg-slate-100'" class="px-3 py-2 rounded-lg text-sm transition-colors">20%</button>
                 <input type="number" [(ngModel)]="tipPercent" class="w-20 px-2 py-2 border rounded-lg text-sm" placeholder="Custom">
               </div>
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Number of People</label>
               <input type="number" [(ngModel)]="tipSplit" min="1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">
             </div>
           </div>
           
           <div class="grid grid-cols-2 gap-4">
              <div class="bg-orange-50 p-4 rounded-lg">
                <div class="text-xs text-slate-500 uppercase tracking-wide">Tip Amount</div>
                <div class="text-2xl font-bold text-orange-600">{{ tipResult().tip | number:'1.2-2' }}</div>
              </div>
              <div class="bg-slate-100 p-4 rounded-lg">
                <div class="text-xs text-slate-500 uppercase tracking-wide">Total Per Person</div>
                <div class="text-2xl font-bold text-slate-800">{{ tipResult().perPerson | number:'1.2-2' }}</div>
              </div>
           </div>
           <div class="text-center text-sm text-slate-500">
             Total Bill: <span class="font-bold">{{ tipResult().total | number:'1.2-2' }}</span>
           </div>
        </div>
      }
    </div>
  `
})
export class CalculatorFinanceExtraComponent {
  type = input.required<string>();
  title = input.required<string>();

  // Salary State
  salaryGross = signal(50000);
  salaryTax = signal(10);
  salaryDeductions = signal(1800);

  salaryResult = computed(() => {
    const gross = this.salaryGross();
    const taxAmt = gross * (this.salaryTax() / 100);
    const ded = this.salaryDeductions();
    return {
      net: gross - taxAmt - ded,
      totalDed: taxAmt + ded
    };
  });

  // FD State
  fdPrincipal = signal(100000);
  fdRate = signal(6.5);
  fdYears = signal(5);

  fdResult = computed(() => {
    const P = this.fdPrincipal();
    const r = this.fdRate() / 100;
    const t = this.fdYears();
    const n = 4; // Quarterly compounding
    
    // A = P(1 + r/n)^(nt)
    const maturity = P * Math.pow(1 + r/n, n*t);
    return {
      maturity,
      interest: maturity - P
    };
  });

  // Compound Interest State
  ciPrincipal = signal(10000);
  ciRate = signal(8);
  ciYears = signal(5);
  ciFrequency = signal(1); // 1 = Annual

  ciResult = computed(() => {
    const P = this.ciPrincipal();
    const r = this.ciRate() / 100;
    const t = this.ciYears();
    const n = this.ciFrequency();

    // A = P(1 + r/n)^(nt)
    const amount = P * Math.pow(1 + r/n, n * t);
    return {
      amount,
      interest: amount - P
    };
  });

  // Loan Eligibility State
  eligIncome = signal(80000);
  eligExpenses = signal(15000);
  eligRate = signal(9.5);
  eligYears = signal(20);

  eligResult = computed(() => {
    const income = this.eligIncome();
    const existingObs = this.eligExpenses();
    
    // Simplified Logic: 
    // Bank assumes ~50% of gross income is available for ALL EMIs.
    // Available for New Loan = (Income * 0.5) - ExistingEMIs
    const maxEmi = (income * 0.5) - existingObs;
    
    if (maxEmi <= 0) return 0;

    const r = this.eligRate() / 12 / 100;
    const n = this.eligYears() * 12;

    // Loan Amount = EMI * [ ( (1+r)^n - 1 ) / ( r * (1+r)^n ) ]
    const P = maxEmi * ( (Math.pow(1+r, n) - 1) / (r * Math.pow(1+r, n)) );
    
    return P;
  });

  // Tip Calculator
  tipBill = signal(100);
  tipPercent = signal(15);
  tipSplit = signal(1);

  tipResult = computed(() => {
    const bill = this.tipBill();
    const tip = bill * (this.tipPercent() / 100);
    const total = bill + tip;
    const split = this.tipSplit() > 0 ? this.tipSplit() : 1;
    
    return {
      tip,
      total,
      perPerson: total / split
    };
  });
}