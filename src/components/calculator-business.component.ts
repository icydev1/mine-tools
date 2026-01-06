import { Component, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface InvoiceItem {
  desc: string;
  qty: number;
  rate: number;
}

@Component({
  selector: 'app-calculator-business',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      <!-- ROI Calculator -->
      @if (type() === 'roi') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Total Invested</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Amount Returned</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none">
             </div>
          </div>
          <div class="bg-emerald-50 p-6 rounded-lg text-center">
            <div class="text-sm text-slate-500 mb-1">Return on Investment</div>
            <div class="text-3xl font-bold" [class.text-emerald-600]="roiResult() >= 0" [class.text-red-600]="roiResult() < 0">
              {{ roiResult() | number:'1.2-2' }}%
            </div>
            <div class="text-sm text-slate-600 mt-2">
               Net Profit: {{ val2() - val1() | number:'1.2-2' }}
            </div>
          </div>
        </div>
      }

      <!-- Margin Calculator -->
      @if (type() === 'margin') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Cost of Goods</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Revenue / Sale Price</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
             </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-blue-50 p-4 rounded-lg text-center">
               <div class="text-sm text-slate-500 mb-1">Gross Margin</div>
               <div class="text-2xl font-bold text-blue-700">{{ marginResult() | number:'1.2-2' }}%</div>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg text-center">
               <div class="text-sm text-slate-500 mb-1">Profit</div>
               <div class="text-2xl font-bold text-blue-700">{{ val2() - val1() | number:'1.2-2' }}</div>
            </div>
          </div>
        </div>
      }
      
      <!-- Markup Calculator -->
      @if (type() === 'markup') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Cost</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Markup (%)</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
          </div>
          <div class="bg-indigo-50 p-6 rounded-lg text-center">
             <div class="text-sm text-slate-500 mb-1">Final Sale Price</div>
             <div class="text-3xl font-bold text-indigo-700">{{ val1() * (1 + val2() / 100) | number:'1.2-2' }}</div>
             <div class="text-sm text-slate-600 mt-2">
                Profit: {{ (val1() * (1 + val2() / 100)) - val1() | number:'1.2-2' }}
             </div>
          </div>
        </div>
      }

      <!-- Break-even Calculator -->
      @if (type() === 'break-even') {
        <div class="space-y-6">
          <div class="space-y-3">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Fixed Costs</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-500 outline-none">
             </div>
             <div class="grid grid-cols-2 gap-4">
               <div>
                 <label class="block text-sm font-medium text-slate-600 mb-1">Variable Cost/Unit</label>
                 <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-500 outline-none">
               </div>
               <div>
                 <label class="block text-sm font-medium text-slate-600 mb-1">Price/Unit</label>
                 <input type="number" [(ngModel)]="val3" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-500 outline-none">
               </div>
             </div>
          </div>
          
          <div class="bg-slate-100 p-6 rounded-lg text-center">
             <div class="text-sm text-slate-500 mb-1">Break-Even Point</div>
             <div class="text-3xl font-bold text-slate-800">
               {{ breakEvenResult() | number:'1.0-0' }} <span class="text-lg font-normal text-slate-500">units</span>
             </div>
             @if (breakEvenResult() < 0) {
               <div class="text-xs text-red-500 mt-2">Price must be higher than variable cost!</div>
             }
          </div>
        </div>
      }

      <!-- VAT Calculator -->
      @if (type() === 'vat') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Amount</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">VAT Rate (%)</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
             </div>
          </div>

          <div class="flex rounded-lg bg-slate-100 p-1">
            <button 
              (click)="isExclusive.set(true)"
              [class.bg-white]="isExclusive()"
              [class.shadow-sm]="isExclusive()"
              class="flex-1 py-1.5 rounded-md text-sm font-medium transition-all">
              Exclusive (Add VAT)
            </button>
            <button 
              (click)="isExclusive.set(false)"
              [class.bg-white]="!isExclusive()"
              [class.shadow-sm]="!isExclusive()"
              class="flex-1 py-1.5 rounded-md text-sm font-medium transition-all">
              Inclusive (Remove VAT)
            </button>
          </div>

          <div class="grid grid-cols-1 gap-4">
             <div class="flex justify-between items-center p-3 border-b border-slate-100">
                <span class="text-slate-500">Net Amount</span>
                <span class="text-lg font-semibold text-slate-700">{{ vatResult().net | number:'1.2-2' }}</span>
             </div>
             <div class="flex justify-between items-center p-3 border-b border-slate-100">
                <span class="text-slate-500">VAT Amount</span>
                <span class="text-lg font-semibold text-purple-600">{{ vatResult().vat | number:'1.2-2' }}</span>
             </div>
             <div class="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span class="text-slate-700 font-medium">Gross Amount</span>
                <span class="text-2xl font-bold text-purple-700">{{ vatResult().gross | number:'1.2-2' }}</span>
             </div>
          </div>
        </div>
      }

      <!-- Invoice Generator -->
      @if (type() === 'invoice') {
         <div class="space-y-6">
           <div class="space-y-4">
             @for (item of invItems(); track $index) {
                <div class="grid grid-cols-12 gap-2 items-end">
                   <div class="col-span-6">
                      <label class="text-xs text-slate-500" *ngIf="$index===0">Description</label>
                      <input type="text" [(ngModel)]="item.desc" placeholder="Item name" class="w-full px-2 py-2 border rounded outline-none text-sm">
                   </div>
                   <div class="col-span-2">
                      <label class="text-xs text-slate-500" *ngIf="$index===0">Qty</label>
                      <input type="number" [(ngModel)]="item.qty" class="w-full px-2 py-2 border rounded outline-none text-sm">
                   </div>
                   <div class="col-span-3">
                      <label class="text-xs text-slate-500" *ngIf="$index===0">Rate</label>
                      <input type="number" [(ngModel)]="item.rate" class="w-full px-2 py-2 border rounded outline-none text-sm">
                   </div>
                   <div class="col-span-1">
                      <button (click)="removeInvItem($index)" class="text-red-500 hover:text-red-700 p-2">
                         &times;
                      </button>
                   </div>
                </div>
             }
             
             <button (click)="addInvItem()" class="text-sm text-indigo-600 font-medium hover:underline">+ Add Item</button>
           </div>
           
           <div class="border-t border-slate-200 pt-4 flex justify-between items-center">
              <div class="flex items-center gap-2">
                 <label class="text-sm text-slate-600">Tax Rate (%)</label>
                 <input type="number" [(ngModel)]="invTax" class="w-20 px-2 py-1 border rounded outline-none">
              </div>
              
              <div class="text-right space-y-1">
                 <div class="text-sm text-slate-500">Subtotal: {{ invTotals().sub | number:'1.2-2' }}</div>
                 <div class="text-sm text-slate-500">Tax: {{ invTotals().tax | number:'1.2-2' }}</div>
                 <div class="text-xl font-bold text-slate-800">Total: {{ invTotals().total | number:'1.2-2' }}</div>
              </div>
           </div>
           
           <div class="bg-yellow-50 p-3 rounded text-xs text-yellow-700">
              Note: This is a simple estimator. For professional invoicing, please use dedicated software.
           </div>
         </div>
      }
    </div>
  `
})
export class CalculatorBusinessComponent {
  type = input.required<string>();
  title = input.required<string>();
  
  val1 = signal(1000);
  val2 = signal(10);
  val3 = signal(20);

  // VAT specific
  isExclusive = signal(true);

  // Invoice specific
  invItems = signal<InvoiceItem[]>([{ desc: 'Web Development', qty: 10, rate: 50 }]);
  invTax = signal(10);

  roiResult = computed(() => {
    if (this.val1() === 0) return 0;
    return ((this.val2() - this.val1()) / this.val1()) * 100;
  });

  marginResult = computed(() => {
    if (this.val2() === 0) return 0;
    return ((this.val2() - this.val1()) / this.val2()) * 100;
  });

  breakEvenResult = computed(() => {
    const contribution = this.val3() - this.val2();
    if (contribution <= 0) return -1;
    return this.val1() / contribution;
  });

  vatResult = computed(() => {
    const amt = this.val1();
    const r = this.val2();
    
    if (this.isExclusive()) {
      // Exclusive: Amount is Net
      const vat = amt * (r / 100);
      const gross = amt + vat;
      return { net: amt, vat, gross };
    } else {
      // Inclusive: Amount is Gross
      // Gross = Net * (1 + r) => Net = Gross / (1 + r)
      const net = amt / (1 + (r / 100));
      const vat = amt - net;
      return { net, vat, gross: amt };
    }
  });

  invTotals = computed(() => {
    const sub = this.invItems().reduce((acc, i) => acc + (i.qty * i.rate), 0);
    const tax = sub * (this.invTax() / 100);
    return { sub, tax, total: sub + tax };
  });

  addInvItem() {
    this.invItems.update(items => [...items, { desc: '', qty: 1, rate: 0 }]);
  }

  removeInvItem(idx: number) {
    this.invItems.update(items => items.filter((_, i) => i !== idx));
  }
}