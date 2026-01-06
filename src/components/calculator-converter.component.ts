import { Component, input, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-converter',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      @if (type() === 'unit-converter') {
        <div class="mb-6">
           <label class="block text-sm font-medium text-slate-600 mb-2">Category</label>
           <div class="flex flex-wrap gap-2">
             @for (cat of categories; track cat) {
               <button 
                 (click)="selectedCat.set(cat)"
                 [class.bg-indigo-600]="selectedCat() === cat"
                 [class.text-white]="selectedCat() === cat"
                 [class.bg-slate-100]="selectedCat() !== cat"
                 [class.text-slate-600]="selectedCat() !== cat"
                 class="px-3 py-1.5 rounded-md text-sm font-medium transition-all capitalize">
                 {{ cat }}
               </button>
             }
           </div>
        </div>
      }

      <div class="flex flex-col md:flex-row gap-6 items-center">
        <!-- Input Side -->
        <div class="flex-1 w-full space-y-2">
           <input type="number" [ngModel]="val1()" (ngModelChange)="updateVal1($event)" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-lg">
           <select [ngModel]="unit1()" (ngModelChange)="updateUnit1($event)" class="w-full px-3 py-2 bg-slate-50 border rounded-md text-sm">
             @for (u of units(); track u.key) {
               <option [value]="u.key">{{ u.name }}</option>
             }
           </select>
        </div>

        <div class="text-slate-400 text-2xl font-light">=</div>

        <!-- Output Side -->
        <div class="flex-1 w-full space-y-2">
           <input type="number" [ngModel]="val2()" (ngModelChange)="updateVal2($event)" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-lg bg-slate-50" readonly>
           <select [ngModel]="unit2()" (ngModelChange)="updateUnit2($event)" class="w-full px-3 py-2 bg-slate-50 border rounded-md text-sm">
             @for (u of units(); track u.key) {
               <option [value]="u.key">{{ u.name }}</option>
             }
           </select>
        </div>
      </div>
    </div>
  `
})
export class CalculatorConverterComponent {
  type = input.required<string>();
  title = input.required<string>();
  
  categories = ['length', 'mass', 'volume', 'temperature', 'area'];
  selectedCat = signal('length');

  val1 = signal(1);
  val2 = signal(1);
  unit1 = signal('');
  unit2 = signal('');

  // Define units based on type and category
  units = computed(() => {
    const t = this.type();
    
    if (t === 'data-unit') {
       return [
        { key: 'b', name: 'Bytes (B)', factor: 1 },
        { key: 'kb', name: 'Kilobytes (KB)', factor: 1024 },
        { key: 'mb', name: 'Megabytes (MB)', factor: 1048576 },
        { key: 'gb', name: 'Gigabytes (GB)', factor: 1073741824 },
        { key: 'tb', name: 'Terabytes (TB)', factor: 1099511627776 }
      ];
    } 
    
    if (t === 'mileage') {
        return [
           { key: 'mpg-us', name: 'MPG (US)', factor: 1 },
           { key: 'mpg-uk', name: 'MPG (UK)', factor: 1.20095 },
           { key: 'kml', name: 'km/L', factor: 2.35215 }
        ];
    }

    // Universal Unit Converter Categories
    const cat = this.selectedCat();
    if (cat === 'length') {
      return [
        { key: 'm', name: 'Meters (m)', factor: 1 },
        { key: 'km', name: 'Kilometers (km)', factor: 1000 },
        { key: 'cm', name: 'Centimeters (cm)', factor: 0.01 },
        { key: 'mm', name: 'Millimeters (mm)', factor: 0.001 },
        { key: 'ft', name: 'Feet (ft)', factor: 0.3048 },
        { key: 'in', name: 'Inches (in)', factor: 0.0254 },
        { key: 'mi', name: 'Miles (mi)', factor: 1609.34 }
      ];
    }
    if (cat === 'mass') {
      return [
        { key: 'kg', name: 'Kilograms (kg)', factor: 1 },
        { key: 'g', name: 'Grams (g)', factor: 0.001 },
        { key: 'mg', name: 'Milligrams (mg)', factor: 0.000001 },
        { key: 'lb', name: 'Pounds (lb)', factor: 0.453592 },
        { key: 'oz', name: 'Ounces (oz)', factor: 0.0283495 }
      ];
    }
    if (cat === 'volume') {
      return [
        { key: 'l', name: 'Liters (L)', factor: 1 },
        { key: 'ml', name: 'Milliliters (ml)', factor: 0.001 },
        { key: 'gal', name: 'Gallons (US)', factor: 3.78541 },
        { key: 'floz', name: 'Fluid Oz (US)', factor: 0.0295735 }
      ];
    }
    if (cat === 'area') {
      return [
        { key: 'sqm', name: 'Square Meters (m²)', factor: 1 },
        { key: 'sqft', name: 'Square Feet (ft²)', factor: 0.092903 },
        { key: 'acre', name: 'Acres', factor: 4046.86 },
        { key: 'ha', name: 'Hectares', factor: 10000 }
      ];
    }
    if (cat === 'temperature') {
      return [
        { key: 'c', name: 'Celsius (°C)', factor: 1 }, // Factor unused for temp
        { key: 'f', name: 'Fahrenheit (°F)', factor: 1 },
        { key: 'k', name: 'Kelvin (K)', factor: 1 }
      ];
    }
    return [];
  });

  constructor() {
    // Reset units when category changes
    effect(() => {
       const u = this.units();
       if (u.length > 0) {
         this.unit1.set(u[0].key);
         this.unit2.set(u.length > 1 ? u[1].key : u[0].key);
         this.updateVal1(this.val1()); // recalculate
       }
    });
  }

  // Conversion logic
  convert(value: number, fromUnit: string, toUnit: string): number {
    if (this.selectedCat() === 'temperature' && this.type() === 'unit-converter') {
      return this.convertTemp(value, fromUnit, toUnit);
    }

    const list = this.units();
    const fromFactor = list.find(u => u.key === fromUnit)?.factor || 1;
    const toFactor = list.find(u => u.key === toUnit)?.factor || 1;
    
    // Convert to base then to target
    const base = value * fromFactor;
    return base / toFactor;
  }

  convertTemp(val: number, from: string, to: string): number {
    if (from === to) return val;
    
    let celsius = val;
    // To Celsius
    if (from === 'f') celsius = (val - 32) * 5/9;
    if (from === 'k') celsius = val - 273.15;

    // From Celsius
    if (to === 'f') return (celsius * 9/5) + 32;
    if (to === 'k') return celsius + 273.15;
    
    return celsius; // to 'c'
  }

  updateVal1(v: number) {
    this.val1.set(v);
    this.val2.set(this.convert(v, this.unit1(), this.unit2()));
  }

  updateUnit1(u: string) {
    this.unit1.set(u);
    this.val2.set(this.convert(this.val1(), u, this.unit2()));
  }

  updateUnit2(u: string) {
    this.unit2.set(u);
    this.val2.set(this.convert(this.val1(), this.unit1(), u));
  }
  
  updateVal2(v: number) {
     // Readonly output currently
  }
}