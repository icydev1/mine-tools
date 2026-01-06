import { Component, input, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tools-dev',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-2xl font-bold text-slate-800 mb-6">{{ title() }}</h2>
      
      <!-- Password Generator -->
      @if (type() === 'password') {
        <div class="space-y-6">
           <div class="bg-slate-100 p-4 rounded-lg flex justify-between items-center">
              <code class="text-xl font-mono text-slate-800 break-all">{{ result() }}</code>
              <button (click)="generatePassword()" class="ml-4 p-2 text-indigo-600 hover:bg-indigo-50 rounded" title="Regenerate">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
           </div>
           
           <div>
              <label class="flex justify-between text-sm font-medium text-slate-600 mb-2">
                 <span>Length</span>
                 <span>{{ len() }}</span>
              </label>
              <input type="range" [(ngModel)]="len" min="6" max="32" class="w-full accent-indigo-600">
           </div>

           <div class="flex flex-wrap gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" [(ngModel)]="useUpper" class="w-4 h-4 text-indigo-600 rounded">
                <span class="text-slate-700">A-Z</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" [(ngModel)]="useNum" class="w-4 h-4 text-indigo-600 rounded">
                <span class="text-slate-700">0-9</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" [(ngModel)]="useSym" class="w-4 h-4 text-indigo-600 rounded">
                <span class="text-slate-700">!@#</span>
              </label>
           </div>
           
           <button (click)="generatePassword()" class="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
             Generate New Password
           </button>
        </div>
      }

      <!-- Slug Generator -->
      @if (type() === 'slug') {
        <div class="space-y-6">
           <div>
             <label class="block text-sm font-medium text-slate-600 mb-2">Input Text</label>
             <input type="text" [(ngModel)]="inputText" (ngModelChange)="generateSlug()" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Hello World!">
           </div>
           
           <div>
             <label class="block text-sm font-medium text-slate-600 mb-2">Slug Style</label>
             <div class="flex flex-wrap gap-2">
                <button (click)="setSlugType('kebab')" [class]="slugType() === 'kebab' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'" class="px-3 py-1.5 rounded-md text-sm font-medium transition-all">Standard ( - )</button>
                <button (click)="setSlugType('snake')" [class]="slugType() === 'snake' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'" class="px-3 py-1.5 rounded-md text-sm font-medium transition-all">Snake ( _ )</button>
                <button (click)="setSlugType('camel')" [class]="slugType() === 'camel' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'" class="px-3 py-1.5 rounded-md text-sm font-medium transition-all">camelCase</button>
                <button (click)="setSlugType('pascal')" [class]="slugType() === 'pascal' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'" class="px-3 py-1.5 rounded-md text-sm font-medium transition-all">PascalCase</button>
                <button (click)="setSlugType('clean')" [class]="slugType() === 'clean' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'" class="px-3 py-1.5 rounded-md text-sm font-medium transition-all">Clean</button>
             </div>
           </div>

           <div>
             <label class="block text-sm font-medium text-slate-600 mb-2">Generated Slug</label>
             <div class="bg-slate-100 p-4 rounded-lg font-mono text-indigo-600 break-all border border-slate-200 min-h-[3.5rem] flex items-center relative group">
                {{ slugResult() }}
                @if(slugResult()) {
                  <button (click)="copySlug()" class="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-md shadow-sm text-slate-500 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all" title="Copy to clipboard">
                     <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  </button>
                }
             </div>
           </div>
        </div>
      }

      <!-- Meta Tag Generator -->
      @if (type() === 'meta-tag') {
         <div class="space-y-6">
           <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-slate-600 mb-1">Page Title</label>
                <input type="text" [(ngModel)]="metaTitle" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
                <div class="text-xs text-right mt-1" [class.text-red-500]="metaTitle().length > 60">{{ metaTitle().length }}/60</div>
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-600 mb-1">Description</label>
                <textarea [(ngModel)]="metaDesc" rows="3" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"></textarea>
                <div class="text-xs text-right mt-1" [class.text-red-500]="metaDesc().length > 160">{{ metaDesc().length }}/160</div>
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-600 mb-1">Keywords (comma separated)</label>
                <input type="text" [(ngModel)]="metaKeywords" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              </div>
           </div>
           
           <div class="bg-slate-800 p-4 rounded-lg relative group">
              <pre class="text-slate-300 text-xs sm:text-sm font-mono whitespace-pre-wrap break-all">{{ metaResult() }}</pre>
              <button (click)="copyMeta()" class="absolute top-2 right-2 p-2 bg-white/10 hover:bg-white/20 rounded text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
              </button>
           </div>
         </div>
      }

      <!-- QR Generator -->
      @if (type() === 'qr') {
        <div class="space-y-6">
           <div>
             <label class="block text-sm font-medium text-slate-600 mb-2">Content (URL or Text)</label>
             <input type="text" [(ngModel)]="qrData" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="https://example.com">
           </div>
           
           @if (qrData()) {
             <div class="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-200">
                <img [src]="'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + qrData()" alt="QR Code" class="rounded-lg shadow-sm">
                <p class="mt-4 text-xs text-slate-400">Right click to save image</p>
             </div>
           }
        </div>
      }

      <!-- Word Counter -->
      @if (type() === 'word-counter') {
        <div class="space-y-6">
           <div>
             <textarea [(ngModel)]="wcText" rows="8" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-y" placeholder="Type or paste your text here..."></textarea>
           </div>
           
           <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div class="bg-indigo-50 p-4 rounded-lg text-center">
               <div class="text-3xl font-bold text-indigo-700">{{ wcStats().words | number }}</div>
               <div class="text-xs text-slate-500 uppercase font-semibold">Words</div>
             </div>
             <div class="bg-indigo-50 p-4 rounded-lg text-center">
               <div class="text-3xl font-bold text-indigo-700">{{ wcStats().chars | number }}</div>
               <div class="text-xs text-slate-500 uppercase font-semibold">Characters</div>
             </div>
             <div class="bg-indigo-50 p-4 rounded-lg text-center">
               <div class="text-3xl font-bold text-indigo-700">{{ wcStats().sentences | number }}</div>
               <div class="text-xs text-slate-500 uppercase font-semibold">Sentences</div>
             </div>
             <div class="bg-indigo-50 p-4 rounded-lg text-center">
               <div class="text-3xl font-bold text-indigo-700">{{ wcStats().paragraphs | number }}</div>
               <div class="text-xs text-slate-500 uppercase font-semibold">Paragraphs</div>
             </div>
           </div>
           
           <div class="text-center text-sm text-slate-500">
              Est. Reading Time: <span class="font-bold text-indigo-600">{{ wcStats().readTime }} min</span>
           </div>
        </div>
      }

      <!-- Lorem Ipsum -->
      @if (type() === 'lorem-ipsum') {
        <div class="space-y-6">
           <div class="flex items-center gap-4">
              <div>
                 <label class="block text-sm font-medium text-slate-600 mb-1">Paragraphs</label>
                 <input type="number" [(ngModel)]="loremCount" min="1" max="20" class="w-20 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none">
              </div>
              <div class="flex-1 pt-6">
                 <button (click)="generateLorem()" class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Generate Text</button>
              </div>
           </div>
           
           <div class="bg-slate-50 p-4 rounded-lg border border-slate-200 max-h-96 overflow-y-auto relative group">
              <p class="whitespace-pre-wrap text-slate-700 leading-relaxed">{{ loremText() }}</p>
              <button (click)="copyLorem()" class="absolute top-2 right-2 p-2 bg-white/50 hover:bg-white rounded shadow-sm text-slate-600 opacity-0 group-hover:opacity-100 transition-all">
                  Copy
              </button>
           </div>
        </div>
      }

      <!-- Aspect Ratio -->
      @if (type() === 'aspect-ratio') {
        <div class="space-y-6">
           <div class="grid grid-cols-2 gap-4">
              <div>
                 <label class="block text-sm font-medium text-slate-600 mb-1">Width</label>
                 <input type="number" [(ngModel)]="arWidth" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 outline-none">
              </div>
              <div>
                 <label class="block text-sm font-medium text-slate-600 mb-1">Height</label>
                 <input type="number" [(ngModel)]="arHeight" class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-pink-500 outline-none">
              </div>
           </div>
           
           <div class="bg-pink-50 p-6 rounded-lg text-center">
              <div class="text-sm text-slate-500 mb-1">Ratio</div>
              <div class="text-4xl font-bold text-pink-700">{{ arResult() }}</div>
           </div>

           <div>
              <label class="block text-sm font-medium text-slate-600 mb-2">Common Ratios</label>
              <div class="flex gap-2 flex-wrap">
                 <button (click)="setRatio(16,9)" class="px-3 py-1 bg-white border border-slate-200 rounded text-sm hover:border-pink-500">16:9</button>
                 <button (click)="setRatio(4,3)" class="px-3 py-1 bg-white border border-slate-200 rounded text-sm hover:border-pink-500">4:3</button>
                 <button (click)="setRatio(1,1)" class="px-3 py-1 bg-white border border-slate-200 rounded text-sm hover:border-pink-500">1:1</button>
                 <button (click)="setRatio(21,9)" class="px-3 py-1 bg-white border border-slate-200 rounded text-sm hover:border-pink-500">21:9</button>
              </div>
           </div>
        </div>
      }

      <!-- Color Converter -->
      @if (type() === 'color-converter') {
         <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-slate-600 mb-1">Pick Color</label>
              <div class="flex gap-4 items-center">
                 <input type="color" [(ngModel)]="colorHex" (ngModelChange)="updateColorFromHex($event)" class="h-12 w-12 rounded border-none cursor-pointer">
                 <input type="text" [(ngModel)]="colorHex" (ngModelChange)="updateColorFromHex($event)" class="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none font-mono uppercase" placeholder="#FFFFFF">
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div class="bg-slate-50 p-4 rounded-lg">
                  <div class="text-xs text-slate-500 mb-1">RGB</div>
                  <div class="font-mono text-lg font-bold text-slate-800">{{ colorRgb() }}</div>
               </div>
               <div class="bg-slate-50 p-4 rounded-lg">
                  <div class="text-xs text-slate-500 mb-1">HSL</div>
                  <div class="font-mono text-lg font-bold text-slate-800">{{ colorHsl() }}</div>
               </div>
            </div>
            
            <div class="h-20 rounded-lg w-full border border-slate-200" [style.background-color]="colorHex()"></div>
         </div>
      }

      <!-- Case Converter -->
      @if (type() === 'case-converter') {
         <div class="space-y-6">
            <div>
              <textarea [(ngModel)]="caseText" rows="6" class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Type or paste text to convert..."></textarea>
            </div>
            
            <div class="flex flex-wrap gap-2">
               <button (click)="convertCase('upper')" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors">UPPERCASE</button>
               <button (click)="convertCase('lower')" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors">lowercase</button>
               <button (click)="convertCase('title')" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors">Title Case</button>
               <button (click)="convertCase('sentence')" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors">Sentence case</button>
               <button (click)="convertCase('inverse')" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors">iNVERSE cASE</button>
            </div>

            <div>
               <div class="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group min-h-[4rem]">
                  <p class="whitespace-pre-wrap text-slate-700">{{ caseText() }}</p>
                  <button (click)="copyCase()" class="absolute top-2 right-2 p-2 bg-white/50 hover:bg-white rounded shadow-sm text-slate-600 opacity-0 group-hover:opacity-100 transition-all">Copy</button>
               </div>
            </div>
         </div>
      }

      <!-- JSON Formatter -->
      @if (type() === 'json-formatter') {
        <div class="space-y-6">
           <div class="grid grid-cols-1 md:grid-cols-2 gap-4 h-[500px]">
              <div class="flex flex-col h-full">
                 <label class="text-sm font-medium text-slate-600 mb-2">Input JSON</label>
                 <textarea [(ngModel)]="jsonInput" class="flex-1 w-full p-4 border rounded-lg font-mono text-xs focus:ring-2 focus:ring-indigo-500 outline-none resize-none" placeholder='{"key": "value"}'></textarea>
              </div>
              <div class="flex flex-col h-full">
                 <label class="text-sm font-medium text-slate-600 mb-2 flex justify-between">
                    <span>Output</span>
                    <span [class.text-red-500]="jsonError()" [class.text-green-500]="!jsonError()">{{ jsonError() ? 'Invalid JSON' : 'Valid JSON' }}</span>
                 </label>
                 <textarea [value]="jsonOutput()" readonly class="flex-1 w-full p-4 border rounded-lg font-mono text-xs bg-slate-50 outline-none resize-none"></textarea>
              </div>
           </div>
           
           <div class="flex gap-2 justify-center">
              <button (click)="formatJson(2)" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Prettify (2 spaces)</button>
              <button (click)="formatJson(4)" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Prettify (4 spaces)</button>
              <button (click)="minifyJson()" class="px-4 py-2 bg-slate-600 text-white rounded hover:bg-slate-700">Minify</button>
           </div>
        </div>
      }

      <!-- UUID Generator -->
      @if (type() === 'uuid-generator') {
         <div class="space-y-6">
            <div class="flex flex-col items-center justify-center py-8">
               <div class="text-3xl md:text-5xl font-mono font-bold text-slate-800 break-all text-center mb-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
                  {{ uuidValue() }}
               </div>
               
               <div class="flex gap-4">
                  <button (click)="generateUuid()" class="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                     Generate New UUID
                  </button>
                  <button (click)="copyUuid()" class="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                     Copy
                  </button>
               </div>
            </div>
         </div>
      }
    </div>
  `
})
export class ToolsDevComponent {
  type = input.required<string>();
  title = input.required<string>();
  
  // Password state
  result = signal('P@ssw0rd123');
  len = signal(12);
  useUpper = signal(true);
  useNum = signal(true);
  useSym = signal(true);

  // Slug state
  inputText = signal('');
  slugResult = signal('');
  slugType = signal<'kebab' | 'snake' | 'camel' | 'pascal' | 'clean'>('kebab');

  // Meta Tag State
  metaTitle = signal('My Awesome Page');
  metaDesc = signal('This is a description of my awesome page that should be concise.');
  metaKeywords = signal('seo, tools, generator');
  
  metaResult = computed(() => {
    return `<!-- HTML Meta Tags -->
<title>${this.metaTitle()}</title>
<meta name="description" content="${this.metaDesc()}">

<!-- Google / Search Engine Tags -->
<meta itemprop="name" content="${this.metaTitle()}">
<meta itemprop="description" content="${this.metaDesc()}">

<!-- Facebook Meta Tags -->
<meta property="og:type" content="website">
<meta property="og:title" content="${this.metaTitle()}">
<meta property="og:description" content="${this.metaDesc()}">`;
  });

  // QR State
  qrData = signal('https://minetools.himalayancoders.com');

  // Word Counter State
  wcText = signal('');
  wcStats = computed(() => {
    const text = this.wcText().trim();
    if (!text) return { words: 0, chars: 0, sentences: 0, paragraphs: 0, readTime: 0 };
    
    const words = text.split(/\s+/).filter(w => w.length > 0).length;
    const chars = text.length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0).length;
    const readTime = Math.ceil(words / 200); // 200 wpm

    return { words, chars, sentences, paragraphs, readTime };
  });

  // Lorem Ipsum State
  loremCount = signal(3);
  loremText = signal('Lorem ipsum dolor sit amet...');

  // Aspect Ratio
  arWidth = signal(1920);
  arHeight = signal(1080);
  arResult = computed(() => {
    const w = this.arWidth();
    const h = this.arHeight();
    if (!w || !h) return '';
    const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
    const div = gcd(w, h);
    return `${w/div}:${h/div}`;
  });

  // Color Converter
  colorHex = signal('#6366F1');
  colorRgb = signal('rgb(99, 102, 241)');
  colorHsl = signal('hsl(239, 84%, 67%)');

  // Case Converter
  caseText = signal('');
  
  // JSON Formatter
  jsonInput = signal('');
  jsonOutput = signal('');
  jsonError = signal(false);

  // UUID
  uuidValue = signal(crypto.randomUUID());

  generatePassword() {
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const num = '0123456789';
    const sym = '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    
    let chars = lower;
    if (this.useUpper()) chars += upper;
    if (this.useNum()) chars += num;
    if (this.useSym()) chars += sym;

    let pass = '';
    for (let i = 0; i < this.len(); i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.result.set(pass);
  }

  setSlugType(t: 'kebab' | 'snake' | 'camel' | 'pascal' | 'clean') {
    this.slugType.set(t);
    this.generateSlug();
  }

  generateSlug() {
    const raw = this.inputText().trim();
    if (!raw) {
      this.slugResult.set('');
      return;
    }

    const words = raw
      .replace(/[^a-zA-Z0-9\s-_]/g, '')
      .split(/[\s-_]+/)
      .filter(w => w.length > 0);

    let slug = '';
    const type = this.slugType();

    if (type === 'kebab') {
      slug = words.map(w => w.toLowerCase()).join('-');
    } else if (type === 'snake') {
      slug = words.map(w => w.toLowerCase()).join('_');
    } else if (type === 'clean') {
      slug = words.map(w => w.toLowerCase()).join('');
    } else if (type === 'camel') {
      slug = words.map((w, i) => {
        const lower = w.toLowerCase();
        return i === 0 ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
      }).join('');
    } else if (type === 'pascal') {
       slug = words.map(w => {
        const lower = w.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      }).join('');
    }
    
    this.slugResult.set(slug);
  }

  copySlug() {
    navigator.clipboard.writeText(this.slugResult());
  }

  copyMeta() {
    navigator.clipboard.writeText(this.metaResult());
  }

  generateLorem() {
    const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
    let res = [];
    for (let i = 0; i < this.loremCount(); i++) {
       res.push(lorem);
    }
    this.loremText.set(res.join('\n\n'));
  }

  copyLorem() {
    navigator.clipboard.writeText(this.loremText());
  }

  setRatio(w: number, h: number) {
    this.arWidth.set(w * 100);
    this.arHeight.set(h * 100);
  }

  updateColorFromHex(hex: string) {
    if (!/^#[0-9A-F]{6}$/i.test(hex)) return;
    
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    
    this.colorRgb.set(`rgb(${r}, ${g}, ${b})`);
    
    // RGB to HSL
    const r1 = r / 255;
    const g1 = g / 255;
    const b1 = b / 255;
    
    const max = Math.max(r1, g1, b1);
    const min = Math.min(r1, g1, b1);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r1) h = (g1 - b1) / d + (g1 < b1 ? 6 : 0);
      else if (max === g1) h = (b1 - r1) / d + 2;
      else h = (r1 - g1) / d + 4;
      h /= 6;
    }

    this.colorHsl.set(`hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`);
  }

  convertCase(type: string) {
    const txt = this.caseText();
    let res = '';
    if (type === 'upper') res = txt.toUpperCase();
    else if (type === 'lower') res = txt.toLowerCase();
    else if (type === 'title') {
      res = txt.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
    }
    else if (type === 'sentence') {
      res = txt.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
    }
    else if (type === 'inverse') {
       res = txt.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join('');
    }
    this.caseText.set(res);
  }
  
  copyCase() {
    navigator.clipboard.writeText(this.caseText());
  }

  formatJson(spaces: number) {
    try {
      const obj = JSON.parse(this.jsonInput());
      this.jsonOutput.set(JSON.stringify(obj, null, spaces));
      this.jsonError.set(false);
    } catch(e) {
      this.jsonError.set(true);
      this.jsonOutput.set('');
    }
  }

  minifyJson() {
    try {
       const obj = JSON.parse(this.jsonInput());
       this.jsonOutput.set(JSON.stringify(obj));
       this.jsonError.set(false);
    } catch(e) {
       this.jsonError.set(true);
       this.jsonOutput.set('');
    }
  }

  generateUuid() {
    this.uuidValue.set(crypto.randomUUID());
  }

  copyUuid() {
    navigator.clipboard.writeText(this.uuidValue());
  }
}