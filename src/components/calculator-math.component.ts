import { Component, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-math',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      <!-- Percentage Calculator -->
      @if (type() === 'percentage') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">What is</label>
               <div class="flex items-center gap-2">
                 <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                 <span class="text-slate-500">%</span>
               </div>
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">of</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
             </div>
          </div>
          <div class="bg-blue-50 p-4 rounded-lg text-center">
            <div class="text-sm text-slate-500 mb-1">Result</div>
            <div class="text-3xl font-bold text-blue-700">{{ (val1() / 100) * val2() | number:'1.0-2' }}</div>
          </div>
        </div>
      }

      <!-- Discount Calculator -->
      @if (type() === 'discount') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Original Price</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Discount %</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none">
             </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
             <div class="bg-red-50 p-4 rounded-lg text-center">
                <div class="text-sm text-slate-500 mb-1">You Save</div>
                <div class="text-xl font-bold text-red-600">{{ (val1() * val2() / 100) | number:'1.2-2' }}</div>
             </div>
             <div class="bg-green-50 p-4 rounded-lg text-center">
                <div class="text-sm text-slate-500 mb-1">Final Price</div>
                <div class="text-xl font-bold text-green-700">{{ val1() - (val1() * val2() / 100) | number:'1.2-2' }}</div>
             </div>
          </div>
        </div>
      }

      <!-- Simple Interest -->
      @if (type() === 'simple-interest') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Principal</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Rate (%)</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Time (Years)</label>
               <input type="number" [(ngModel)]="val3" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
          </div>
          <div class="bg-indigo-50 p-4 rounded-lg text-center">
            <div class="text-sm text-slate-500 mb-1">Total Interest</div>
            <div class="text-3xl font-bold text-indigo-700">{{ (val1() * val2() * val3()) / 100 | number:'1.2-2' }}</div>
          </div>
        </div>
      }

      <!-- Average Calculator -->
      @if (type() === 'average') {
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-slate-600 mb-2">Enter Numbers (comma or space separated)</label>
            <textarea [(ngModel)]="numInput" rows="4" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm" placeholder="10, 20, 30, 40..."></textarea>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div class="bg-slate-50 p-4 rounded-lg text-center border border-slate-100">
                <div class="text-xs text-slate-500 uppercase font-semibold">Mean (Avg)</div>
                <div class="text-xl font-bold text-slate-800">{{ avgResult().mean | number:'1.0-2' }}</div>
             </div>
             <div class="bg-slate-50 p-4 rounded-lg text-center border border-slate-100">
                <div class="text-xs text-slate-500 uppercase font-semibold">Median</div>
                <div class="text-xl font-bold text-slate-800">{{ avgResult().median | number:'1.0-2' }}</div>
             </div>
             <div class="bg-slate-50 p-4 rounded-lg text-center border border-slate-100">
                <div class="text-xs text-slate-500 uppercase font-semibold">Min</div>
                <div class="text-xl font-bold text-slate-800">{{ avgResult().min | number }}</div>
             </div>
             <div class="bg-slate-50 p-4 rounded-lg text-center border border-slate-100">
                <div class="text-xs text-slate-500 uppercase font-semibold">Max</div>
                <div class="text-xl font-bold text-slate-800">{{ avgResult().max | number }}</div>
             </div>
          </div>
          <div class="text-xs text-right text-slate-400">Count: {{ avgResult().count }}</div>
        </div>
      }

      <!-- Fraction Calculator -->
      @if (type() === 'fraction') {
        <div class="space-y-6">
           <div class="flex items-center gap-2 md:gap-4 flex-wrap justify-center">
             <!-- Frac 1 -->
             <div class="flex flex-col gap-2 w-20">
               <input type="number" [(ngModel)]="f1Num" class="text-center w-full px-2 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
               <div class="h-0.5 bg-slate-300 w-full"></div>
               <input type="number" [(ngModel)]="f1Den" class="text-center w-full px-2 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>

             <!-- Operator -->
             <select [(ngModel)]="fOp" class="px-2 py-2 bg-slate-100 rounded-lg text-lg font-bold">
               <option value="+">+</option>
               <option value="-">-</option>
               <option value="*">×</option>
               <option value="/">÷</option>
             </select>

             <!-- Frac 2 -->
             <div class="flex flex-col gap-2 w-20">
               <input type="number" [(ngModel)]="f2Num" class="text-center w-full px-2 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
               <div class="h-0.5 bg-slate-300 w-full"></div>
               <input type="number" [(ngModel)]="f2Den" class="text-center w-full px-2 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>

             <div class="text-2xl font-light text-slate-400 mx-2">=</div>

             <!-- Result -->
             <div class="flex flex-col items-center">
                <div class="flex flex-col gap-2 w-20 mb-2">
                   <div class="text-center font-bold text-xl">{{ fracResult().num }}</div>
                   <div class="h-0.5 bg-slate-800 w-full"></div>
                   <div class="text-center font-bold text-xl">{{ fracResult().den }}</div>
                </div>
                <div class="text-sm text-slate-500">Decimal: {{ fracResult().dec | number:'1.2-4' }}</div>
             </div>
           </div>
        </div>
      }

      <!-- Random Number Generator -->
      @if (type() === 'random-number') {
         <div class="space-y-6">
           <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-600 mb-1">Min</label>
                <input type="number" [(ngModel)]="rndMin" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-600 mb-1">Max</label>
                <input type="number" [(ngModel)]="rndMax" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              </div>
           </div>
           
           <div class="flex justify-center">
              <button (click)="generateRandom()" class="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                Generate Number
              </button>
           </div>
           
           <div class="bg-indigo-50 p-10 rounded-xl text-center">
              <div class="text-sm text-slate-500 mb-2">Result</div>
              <div class="text-6xl font-bold text-indigo-700 animate-pulse">{{ rndResult() }}</div>
           </div>
         </div>
      }
    </div>
  `
})
export class CalculatorMathComponent {
  type = input.required<string>();
  title = input.required<string>();
  
  val1 = signal(100);
  val2 = signal(10);
  val3 = signal(1); // Used for simple interest time

  // Average specific
  numInput = signal('10, 25, 40, 60, 100');
  
  // Fraction specific
  f1Num = signal(1);
  f1Den = signal(2);
  f2Num = signal(1);
  f2Den = signal(3);
  fOp = signal('+');

  // Random Number
  rndMin = signal(1);
  rndMax = signal(100);
  rndResult = signal(0);

  avgResult = computed(() => {
    const raw = this.numInput();
    // Split by comma, space, newline
    const numbers = raw.split(/[\s,]+/)
      .map(n => parseFloat(n))
      .filter(n => !isNaN(n));
    
    if (numbers.length === 0) {
      return { mean: 0, median: 0, min: 0, max: 0, count: 0 };
    }

    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / numbers.length;
    
    // Sort for median
    numbers.sort((a, b) => a - b);
    const mid = Math.floor(numbers.length / 2);
    const median = numbers.length % 2 !== 0 ? numbers[mid] : (numbers[mid - 1] + numbers[mid]) / 2;

    return {
      mean,
      median,
      min: numbers[0],
      max: numbers[numbers.length - 1],
      count: numbers.length
    };
  });

  fracResult = computed(() => {
    const n1 = this.f1Num();
    const d1 = this.f1Den() === 0 ? 1 : this.f1Den();
    const n2 = this.f2Num();
    const d2 = this.f2Den() === 0 ? 1 : this.f2Den();
    const op = this.fOp();

    let resNum = 0;
    let resDen = 1;

    if (op === '+') {
      resNum = n1 * d2 + n2 * d1;
      resDen = d1 * d2;
    } else if (op === '-') {
      resNum = n1 * d2 - n2 * d1;
      resDen = d1 * d2;
    } else if (op === '*') {
      resNum = n1 * n2;
      resDen = d1 * d2;
    } else if (op === '/') {
      resNum = n1 * d2;
      resDen = d1 * n2;
    }

    if (resDen === 0) return { num: 0, den: 0, dec: 0 }; // Avoid div by 0

    // Simplify using GCD
    const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
    const common = Math.abs(gcd(resNum, resDen));

    return {
      num: resNum / common,
      den: resDen / common,
      dec: resNum / resDen
    };
  });

  generateRandom() {
    const min = Math.ceil(this.rndMin());
    const max = Math.floor(this.rndMax());
    this.rndResult.set(Math.floor(Math.random() * (max - min + 1)) + min);
  }
}