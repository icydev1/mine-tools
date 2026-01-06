import { Component, input, signal, computed, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator-date',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      @if (type() === 'age') {
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-slate-600 mb-1">Date of Birth</label>
            <input type="date" [ngModel]="birthDate()" (ngModelChange)="birthDate.set($event)" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none">
          </div>

          <div class="grid grid-cols-3 gap-4">
             <div class="bg-purple-50 p-4 rounded-lg text-center">
               <div class="text-2xl font-bold text-purple-700">{{ ageResult().years }}</div>
               <div class="text-xs text-slate-500 uppercase">Years</div>
             </div>
             <div class="bg-purple-50 p-4 rounded-lg text-center">
               <div class="text-2xl font-bold text-purple-700">{{ ageResult().months }}</div>
               <div class="text-xs text-slate-500 uppercase">Months</div>
             </div>
             <div class="bg-purple-50 p-4 rounded-lg text-center">
               <div class="text-2xl font-bold text-purple-700">{{ ageResult().days }}</div>
               <div class="text-xs text-slate-500 uppercase">Days</div>
             </div>
          </div>
          
          <div class="text-center text-sm text-slate-500">
             Next birthday in <span class="font-bold text-purple-600">{{ ageResult().nextBirthday }} days</span>
          </div>
        </div>
      }

      @if (type() === 'date-diff') {
        <div class="space-y-6">
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Start Date</label>
               <input type="date" [(ngModel)]="startDate" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">End Date</label>
               <input type="date" [(ngModel)]="endDate" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
           </div>
           
           <div class="bg-indigo-50 p-6 rounded-lg text-center">
              <div class="text-sm text-slate-500 mb-2">Difference</div>
              <div class="text-4xl font-bold text-indigo-700">{{ diffResult() | number }} <span class="text-lg font-medium text-slate-600">Days</span></div>
              <div class="mt-2 text-sm text-slate-500">
                approx {{ (diffResult() / 7) | number:'1.1-1' }} weeks 
                or {{ (diffResult() / 30.44) | number:'1.1-1' }} months
              </div>
           </div>
        </div>
      }

      @if (type() === 'business-days') {
        <div class="space-y-6">
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Start Date</label>
               <input type="date" [(ngModel)]="bizStartDate" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
             <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Days to Add (Business Days)</label>
               <input type="number" [(ngModel)]="bizDays" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
             </div>
           </div>

           <div class="bg-indigo-50 p-6 rounded-lg text-center">
              <div class="text-sm text-slate-500 mb-2">Target Date (Skipping Weekends)</div>
              <div class="text-3xl font-bold text-indigo-700">{{ bizResult() | date:'fullDate' }}</div>
           </div>
        </div>
      }

      @if (type() === 'timezone') {
         <div class="space-y-6">
            <div>
               <label class="block text-sm font-medium text-slate-600 mb-1">Select Timezone to Check</label>
               <select [(ngModel)]="selectedTz" class="w-full px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">New York (EST/EDT)</option>
                  <option value="America/Los_Angeles">Los Angeles (PST/PDT)</option>
                  <option value="Europe/London">London (GMT/BST)</option>
                  <option value="Europe/Paris">Paris (CET)</option>
                  <option value="Asia/Dubai">Dubai (GST)</option>
                  <option value="Asia/Kolkata">India (IST)</option>
                  <option value="Asia/Singapore">Singapore (SGT)</option>
                  <option value="Asia/Tokyo">Tokyo (JST)</option>
                  <option value="Australia/Sydney">Sydney (AEST)</option>
               </select>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-slate-50 p-4 rounded-lg">
                 <div class="text-xs text-slate-500 mb-1">Your Local Time</div>
                 <div class="text-xl font-bold text-slate-800">{{ currentTime() | date:'mediumTime' }}</div>
                 <div class="text-xs text-slate-400 mt-1">{{ currentTime() | date:'fullDate' }}</div>
              </div>
              <div class="bg-indigo-50 p-4 rounded-lg">
                 <div class="text-xs text-indigo-500 mb-1">Time in {{ selectedTz() }}</div>
                 <div class="text-xl font-bold text-indigo-800">{{ tzResult() }}</div>
              </div>
            </div>
         </div>
      }

      @if (type() === 'pomodoro') {
         <div class="space-y-8 py-4">
            <div class="text-center">
              <div class="text-6xl md:text-8xl font-bold text-slate-800 font-mono mb-4">
                {{ formatTime(pomoTime()) }}
              </div>
              <div class="text-slate-500 uppercase tracking-widest text-sm font-semibold mb-8">{{ pomoState() }}</div>
              
              <div class="flex justify-center gap-4">
                <button *ngIf="!pomoRunning()" (click)="startPomo()" class="px-8 py-3 bg-indigo-600 text-white font-bold rounded-full shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105">
                  START
                </button>
                <button *ngIf="pomoRunning()" (click)="pausePomo()" class="px-8 py-3 bg-amber-500 text-white font-bold rounded-full shadow-lg hover:bg-amber-600 transition-all transform hover:scale-105">
                  PAUSE
                </button>
                <button (click)="resetPomo()" class="px-8 py-3 bg-slate-200 text-slate-600 font-bold rounded-full hover:bg-slate-300 transition-all">
                  RESET
                </button>
              </div>
            </div>
            
            <div class="flex justify-center gap-2 mt-4">
               <button (click)="setPomoMode(25)" [class.bg-indigo-100]="pomoMode()===25" class="px-3 py-1 text-sm rounded-full text-slate-600 hover:bg-indigo-50">Pomodoro</button>
               <button (click)="setPomoMode(5)" [class.bg-indigo-100]="pomoMode()===5" class="px-3 py-1 text-sm rounded-full text-slate-600 hover:bg-indigo-50">Short Break</button>
               <button (click)="setPomoMode(15)" [class.bg-indigo-100]="pomoMode()===15" class="px-3 py-1 text-sm rounded-full text-slate-600 hover:bg-indigo-50">Long Break</button>
            </div>
         </div>
      }

      @if (type() === 'stopwatch') {
         <div class="space-y-8 py-4">
            <div class="text-center">
              <div class="text-6xl md:text-8xl font-bold text-slate-800 font-mono mb-4">
                {{ formatMs(stopwatchTime()) }}
              </div>
              
              <div class="flex justify-center gap-4 mb-8">
                <button *ngIf="!stopwatchRunning()" (click)="startStopwatch()" class="px-8 py-3 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 transition-all transform hover:scale-105">
                  START
                </button>
                <button *ngIf="stopwatchRunning()" (click)="pauseStopwatch()" class="px-8 py-3 bg-red-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 transition-all transform hover:scale-105">
                  STOP
                </button>
                <button (click)="lapStopwatch()" *ngIf="stopwatchRunning()" class="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200 transition-all">
                  LAP
                </button>
                <button (click)="resetStopwatch()" *ngIf="!stopwatchRunning()" class="px-8 py-3 bg-slate-200 text-slate-600 font-bold rounded-full hover:bg-slate-300 transition-all">
                  RESET
                </button>
              </div>

              @if (laps().length > 0) {
                 <div class="max-h-48 overflow-y-auto border-t border-slate-100">
                    <table class="w-full text-sm text-left">
                       <thead class="bg-slate-50 text-slate-500 sticky top-0">
                          <tr>
                             <th class="px-4 py-2">Lap</th>
                             <th class="px-4 py-2 text-right">Time</th>
                          </tr>
                       </thead>
                       <tbody>
                          @for (lap of laps(); track $index) {
                             <tr class="border-b border-slate-50 hover:bg-slate-50">
                                <td class="px-4 py-2 font-medium text-slate-700">#{{ laps().length - $index }}</td>
                                <td class="px-4 py-2 text-right font-mono text-slate-600">{{ formatMs(lap) }}</td>
                             </tr>
                          }
                       </tbody>
                    </table>
                 </div>
              }
            </div>
         </div>
      }
    </div>
  `
})
export class CalculatorDateComponent implements OnDestroy {
  type = input.required<string>();
  title = input.required<string>();
  
  birthDate = signal('2000-01-01');

  // Date Diff State
  startDate = signal(new Date().toISOString().split('T')[0]);
  endDate = signal(new Date(new Date().getTime() + 86400000 * 30).toISOString().split('T')[0]);

  // Biz Days State
  bizStartDate = signal(new Date().toISOString().split('T')[0]);
  bizDays = signal(10);

  // Timezone State
  selectedTz = signal('UTC');
  currentTime = signal(new Date());

  // Pomodoro State
  pomoTime = signal(25 * 60);
  pomoMode = signal(25); // 25, 5, 15
  pomoState = signal('Focus');
  pomoRunning = signal(false);
  private timerId: any;
  private clockId: any;

  // Stopwatch State
  stopwatchTime = signal(0);
  stopwatchRunning = signal(false);
  laps = signal<number[]>([]);
  private stopwatchId: any;
  private lastTime = 0;

  constructor() {
    this.clockId = setInterval(() => {
      this.currentTime.set(new Date());
    }, 1000);
  }

  ngOnDestroy() {
    if (this.timerId) clearInterval(this.timerId);
    if (this.clockId) clearInterval(this.clockId);
    if (this.stopwatchId) clearInterval(this.stopwatchId);
  }

  diffResult = computed(() => {
    const d1 = new Date(this.startDate());
    const d2 = new Date(this.endDate());
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  });

  ageResult = computed(() => {
    const today = new Date();
    const dob = new Date(this.birthDate());
    
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    // Next Birthday
    const nextBday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
    if (today > nextBday) {
      nextBday.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = Math.abs(nextBday.getTime() - today.getTime());
    const nextBirthday = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return { years, months, days, nextBirthday };
  });

  bizResult = computed(() => {
    const start = new Date(this.bizStartDate());
    const daysToAdd = this.bizDays();
    let count = 0;
    const resultDate = new Date(start);

    while (count < daysToAdd) {
       resultDate.setDate(resultDate.getDate() + 1);
       // 0 = Sunday, 6 = Saturday
       const day = resultDate.getDay();
       if (day !== 0 && day !== 6) {
         count++;
       }
    }
    return resultDate;
  });

  tzResult = computed(() => {
    try {
      return this.currentTime().toLocaleString('en-US', {
        timeZone: this.selectedTz(),
        dateStyle: 'medium',
        timeStyle: 'medium'
      });
    } catch (e) {
      return 'Invalid Timezone';
    }
  });

  // Pomodoro Logic
  startPomo() {
    if (this.pomoRunning()) return;
    this.pomoRunning.set(true);
    this.timerId = setInterval(() => {
       const t = this.pomoTime();
       if (t > 0) {
         this.pomoTime.set(t - 1);
       } else {
         this.pausePomo();
         this.pomoState.set('Finished!');
         // Could add audio alert here
       }
    }, 1000);
  }

  pausePomo() {
    this.pomoRunning.set(false);
    if (this.timerId) clearInterval(this.timerId);
  }

  resetPomo() {
    this.pausePomo();
    this.pomoTime.set(this.pomoMode() * 60);
    this.pomoState.set(this.pomoMode() === 25 ? 'Focus' : 'Break');
  }

  setPomoMode(min: number) {
    this.pomoMode.set(min);
    this.resetPomo();
  }

  formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  // Stopwatch Logic
  startStopwatch() {
    if (this.stopwatchRunning()) return;
    this.stopwatchRunning.set(true);
    const startTime = Date.now() - this.stopwatchTime();
    this.stopwatchId = setInterval(() => {
      this.stopwatchTime.set(Date.now() - startTime);
    }, 10);
  }

  pauseStopwatch() {
    this.stopwatchRunning.set(false);
    if (this.stopwatchId) clearInterval(this.stopwatchId);
  }

  resetStopwatch() {
    this.pauseStopwatch();
    this.stopwatchTime.set(0);
    this.laps.set([]);
  }

  lapStopwatch() {
    this.laps.update(l => [this.stopwatchTime(), ...l]);
  }

  formatMs(ms: number): string {
     const minutes = Math.floor(ms / 60000);
     const seconds = Math.floor((ms % 60000) / 1000);
     const centiseconds = Math.floor((ms % 1000) / 10);
     return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  }
}