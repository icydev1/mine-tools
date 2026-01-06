import { Component, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-health',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      <!-- BMI Calculator -->
      @if (type() === 'bmi') {
        <div class="space-y-6">
          <div class="grid grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Weight (kg)</label>
               <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Height (cm)</label>
               <input type="number" [(ngModel)]="val2" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none">
             </div>
          </div>
          
          <div class="bg-slate-50 p-6 rounded-lg text-center">
            <div class="text-sm text-slate-500 mb-1">Your BMI</div>
            <div class="text-4xl font-bold mb-2" 
               [class.text-green-600]="bmiResult().status === 'Normal'"
               [class.text-orange-500]="bmiResult().status === 'Overweight'"
               [class.text-blue-500]="bmiResult().status === 'Underweight'"
               [class.text-red-600]="bmiResult().status === 'Obese'">
              {{ bmiResult().bmi | number:'1.1-1' }}
            </div>
            <div class="inline-block px-3 py-1 rounded-full text-sm font-medium bg-white shadow-sm">
              {{ bmiResult().status }}
            </div>
          </div>
        </div>
      }

      <!-- Water Intake -->
      @if (type() === 'water') {
        <div class="space-y-6">
          <div>
             <label class="block text-sm font-medium text-slate-600 mb-1">Weight (kg)</label>
             <input type="number" [(ngModel)]="val1" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none">
          </div>
          <div class="bg-blue-50 p-6 rounded-lg text-center border border-blue-100">
             <div class="text-sm text-slate-500 mb-1">Recommended Daily Water</div>
             <div class="text-3xl font-bold text-blue-600">{{ val1() * 0.033 | number:'1.1-1' }} Liters</div>
             <p class="text-xs text-slate-400 mt-2">Based on 33ml per kg of body weight.</p>
          </div>
        </div>
      }

      <!-- Pregnancy Due Date -->
      @if (type() === 'pregnancy') {
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-slate-600 mb-1">First Day of Last Period</label>
            <input type="date" [(ngModel)]="pregLmp" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none">
          </div>
          <div class="bg-pink-50 p-6 rounded-lg text-center border border-pink-100">
             <div class="text-sm text-slate-500 mb-1">Estimated Due Date</div>
             <div class="text-3xl font-bold text-pink-600">{{ pregResult() | date:'mediumDate' }}</div>
             <p class="text-xs text-slate-400 mt-2">Calculated by adding 280 days to LMP.</p>
          </div>
        </div>
      }

      <!-- Ideal Weight -->
      @if (type() === 'ideal-weight') {
        <div class="space-y-6">
          <div class="grid grid-cols-2 gap-4">
            <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Gender</label>
               <select [(ngModel)]="iwGender" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white">
                 <option value="male">Male</option>
                 <option value="female">Female</option>
               </select>
            </div>
            <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Height (cm)</label>
               <input type="number" [(ngModel)]="iwHeight" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none">
            </div>
          </div>
          <div class="bg-emerald-50 p-6 rounded-lg text-center border border-emerald-100">
             <div class="text-sm text-slate-500 mb-1">Ideal Body Weight (Robinson Formula)</div>
             <div class="text-3xl font-bold text-emerald-600">{{ iwResult() | number:'1.1-1' }} kg</div>
          </div>
        </div>
      }

      <!-- Calorie/TDEE -->
      @if (type() === 'calorie') {
        <div class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Age</label>
               <input type="number" [(ngModel)]="calAge" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Gender</label>
               <select [(ngModel)]="calGender" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                 <option value="male">Male</option>
                 <option value="female">Female</option>
               </select>
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Height (cm)</label>
               <input type="number" [(ngModel)]="calHeight" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Weight (kg)</label>
               <input type="number" [(ngModel)]="calWeight" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none">
             </div>
             <div class="md:col-span-2">
               <label class="block text-sm font-medium text-slate-600 mb-1">Activity Level</label>
               <select [(ngModel)]="calActivity" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white">
                 <option [value]="1.2">Sedentary (little or no exercise)</option>
                 <option [value]="1.375">Lightly active (1-3 days/week)</option>
                 <option [value]="1.55">Moderately active (3-5 days/week)</option>
                 <option [value]="1.725">Very active (6-7 days/week)</option>
                 <option [value]="1.9">Super active (physical job)</option>
               </select>
             </div>
          </div>
          <div class="bg-orange-50 p-6 rounded-lg text-center border border-orange-100">
             <div class="text-sm text-slate-500 mb-1">Maintenance Calories (TDEE)</div>
             <div class="text-3xl font-bold text-orange-600">{{ calResult() | number:'1.0-0' }} <span class="text-sm font-normal">kcal/day</span></div>
          </div>
        </div>
      }
    </div>
  `
})
export class CalculatorHealthComponent {
  type = input.required<string>();
  title = input.required<string>();
  
  val1 = signal(70); // Weight for BMI/Water
  val2 = signal(170); // Height for BMI

  // Pregnancy State
  pregLmp = signal(new Date().toISOString().split('T')[0]);
  pregResult = computed(() => {
    const d = new Date(this.pregLmp());
    d.setDate(d.getDate() + 280);
    return d;
  });

  // Ideal Weight State
  iwHeight = signal(170);
  iwGender = signal('male');
  iwResult = computed(() => {
    // Robinson formula (1983)
    const hInches = this.iwHeight() / 2.54;
    const over60 = hInches - 60;
    if (over60 < 0) return 0; // Formula works for 5ft+
    
    if (this.iwGender() === 'male') {
       return 52 + (1.9 * over60);
    } else {
       return 49 + (1.7 * over60);
    }
  });

  // Calorie State
  calAge = signal(25);
  calGender = signal('male');
  calHeight = signal(175);
  calWeight = signal(70);
  calActivity = signal(1.2);
  
  calResult = computed(() => {
     // Mifflin-St Jeor Equation
     let bmr = (10 * this.calWeight()) + (6.25 * this.calHeight()) - (5 * this.calAge());
     if (this.calGender() === 'male') {
       bmr += 5;
     } else {
       bmr -= 161;
     }
     return bmr * this.calActivity();
  });

  bmiResult = computed(() => {
    const w = this.val1();
    const h = this.val2() / 100; // cm to m
    if (h <= 0) return { bmi: 0, status: '-' };
    const bmi = w / (h * h);
    
    let status = 'Normal';
    if (bmi < 18.5) status = 'Underweight';
    else if (bmi >= 25 && bmi < 29.9) status = 'Overweight';
    else if (bmi >= 30) status = 'Obese';

    return { bmi, status };
  });
}