import { Injectable } from '@angular/core';
import { Tool } from '../data';

@Injectable({
  providedIn: 'root'
})
export class SeoStaticService {

  generateContent(tool: Tool): string {
    const about = this.generateAboutSection(tool);
    const faqs = this.generateFaqs(tool);
    const whyUs = this.generateWhyUsSection();

    return `
      <div class="space-y-12 animate-fade-in">
        <!-- About Section -->
        <section>
          <h2 class="text-2xl font-bold text-slate-900 mb-4">About the ${tool.name}</h2>
          <div class="text-slate-600 leading-relaxed space-y-4">
            ${about}
          </div>
        </section>

        <!-- Why Choose Mine Tools (Project Info) -->
        <section class="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
          <h2 class="text-xl font-bold text-indigo-900 mb-3">Why Choose Mine Tools?</h2>
          <div class="text-indigo-800 leading-relaxed space-y-2 text-sm">
             ${whyUs}
          </div>
        </section>

        <!-- FAQs Section -->
        <section>
          <h2 class="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions (FAQ)</h2>
          <div class="space-y-4">
            ${faqs}
          </div>
        </section>
      </div>
    `;
  }

  private generateAboutSection(tool: Tool): string {
    return `
      <p>
        Welcome to the <strong>${tool.name}</strong>, a specialized utility designed within our ${tool.category} suite. 
        In today's fast-paced digital world, having quick access to accurate calculations is essential. 
        ${tool.description}
      </p>
      <p>
        Whether you are a professional needing quick estimates or a student double-checking your work, the ${tool.name} 
        provides a reliable, user-friendly interface to get the job done. Our algorithm ensures precision 
        while the responsive design allows you to use this tool on any device, from desktops to smartphones.
      </p>
      <p>
        We prioritize user privacy and speed. Unlike other tools that may require server-side processing, 
        most of our calculations happen right in your browser, ensuring your data remains private and results are instant.
      </p>
    `;
  }

  private generateWhyUsSection(): string {
    return `
      <p>
        <strong>Mine Tools</strong> is a project by Himalayan Coders dedicated to providing a comprehensive suite of high-quality, free online utilities. 
        Our mission is to simplify complex calculations for everyone—from financial planning (EMI, GST, SIP) to health monitoring (BMI, Calories) and developer utilities.
      </p>
      <p class="mt-2">
        We believe in clean design, speed, and privacy. All our tools are optimized for SEO to help you find exactly what you need on Google, 
        and they run efficiently on your device without unnecessary tracking.
      </p>
    `;
  }

  private generateFaqs(tool: Tool): string {
    // 1. Core Functionality (4)
    // 2. Technical & Privacy (4)
    // 3. Usage & Accessibility (3)
    // 4. Category Specific (4-5)
    // Total: ~15-16 questions

    const questions = [
      // --- CORE FUNCTIONALITY ---
      {
        q: `What is the primary function of the ${tool.name}?`,
        a: `The ${tool.name} is designed to ${tool.description.toLowerCase()} It provides instant results based on standard formulas relevant to ${tool.category}.`
      },
      {
        q: `Is the ${tool.name} completely free?`,
        a: `Yes, the ${tool.name} is 100% free to use. Mine Tools does not charge any fees, require subscriptions, or limit the number of calculations you can perform.`
      },
      {
        q: `How accurate are the results from this tool?`,
        a: `We use industry-standard algorithms and high-precision mathematical libraries to ensure accuracy. However, for critical professional or medical decisions, we recommend verifying with a certified expert.`
      },
      {
        q: `Do I need to sign up or register?`,
        a: `No account is required. You can use the ${tool.name} instantly without providing an email address or creating a password.`
      },

      // --- TECHNICAL & PRIVACY ---
      {
        q: `Is my data saved on your servers?`,
        a: `No. We prioritize your privacy. All calculations for the ${tool.name} are performed locally in your web browser. Your inputs are not transmitted to or stored on our servers.`
      },
      {
        q: `Can I use this tool offline?`,
        a: `Yes, once the page is loaded, the ${tool.name} functions using JavaScript in your browser, allowing it to work even if you temporarily lose internet connectivity.`
      },
      {
        q: `Does the ${tool.name} work on mobile devices?`,
        a: `Absolutely. Mine Tools is built with a responsive design, ensuring a seamless experience on smartphones (iOS, Android), tablets, and desktop computers.`
      },
      {
        q: `Are there any browser requirements?`,
        a: `The tool works on all modern web browsers, including Chrome, Firefox, Safari, Edge, and Opera. No plugins or extensions are needed.`
      },

      // --- USAGE & ACCESSIBILITY ---
      {
        q: `Can I share the results?`,
        a: `While we don't have a direct "share result" button to protect privacy, you can easily take a screenshot of the result panel or copy the values to your clipboard.`
      },
      {
        q: `How do I report a bug or suggest a feature?`,
        a: `We welcome feedback! Please visit the Himalayan Coders website or contact our support team to report issues or suggest improvements for the ${tool.name}.`
      },
      {
        q: `Is the interface accessible for screen readers?`,
        a: `We strive to follow web accessibility standards (WCAG). Inputs are labeled, and results are presented in clear text to assist users with screen readers.`
      },

      // --- CATEGORY SPECIFIC (Dynamic) ---
      ...this.getCategoryFaqs(tool)
    ];

    return questions.map(item => `
      <details class="group bg-white rounded-lg border border-slate-200 shadow-sm open:ring-2 open:ring-indigo-500/10 transition-all duration-200">
        <summary class="flex justify-between items-center p-4 cursor-pointer list-none">
          <span class="font-medium text-slate-800 group-hover:text-indigo-600 transition-colors pr-4">${item.q}</span>
          <span class="transition-transform duration-200 group-open:rotate-180 text-slate-400">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
          </span>
        </summary>
        <div class="px-4 pb-4 text-slate-600 leading-relaxed text-sm border-t border-slate-100 pt-3">
          ${item.a}
        </div>
      </details>
    `).join('');
  }

  private getCategoryFaqs(tool: Tool): {q: string, a: string}[] {
    const name = tool.name;
    
    if (tool.category === 'Finance') {
      return [
        { q: `Does the ${name} include bank fees?`, a: `No, this tool calculates pure mathematical values (like interest and principal). Processing fees, insurance, or other bank charges are not included unless specified.` },
        { q: `Can I use this for tax filing?`, a: `The results are estimates for planning purposes. Tax laws vary by country and year. Please consult a qualified chartered accountant for official filings.` },
        { q: `Why does the value differ slightly from my bank's quote?`, a: `Banks may use different compounding frequencies (e.g., daily vs. monthly) or rounding methods. Our ${name} uses standard financial formulas commonly accepted globally.` },
        { q: `Is the interest rate fixed or floating?`, a: `The calculator assumes a fixed interest rate for the duration of the calculation. In real-world scenarios, floating rates may change the tenure or EMI amount.` }
      ];
    }
    
    if (tool.category === 'Health') {
      return [
        { q: `Is the ${name} a substitute for a doctor?`, a: `No. This tool provides statistical estimates based on general population data. It does not constitute medical advice or diagnosis.` },
        { q: `What unit system does it use?`, a: `Most of our health tools support metric (kg/cm) units by default. Please ensure you enter the values in the correct unit as labeled.` },
        { q: `Does this apply to children or athletes?`, a: `Unless explicitly stated, standard health formulas (like BMI) are less accurate for children under 18 or athletes with high muscle mass.` },
        { q: `How often should I check my stats?`, a: `It depends on your goals, but checking weekly or monthly is generally sufficient for tracking trends without obsessing over daily fluctuations.` }
      ];
    }

    if (tool.category === 'Date & Time') {
      return [
        { q: `Does the ${name} account for Leap Years?`, a: `Yes, the algorithm correctly identifies leap years (e.g., 2024, 2028) and adjusts the day count for February accordingly.` },
        { q: `What Time Zone is used for "Now"?`, a: `The tool uses your device's local system time. If you are using a VPN or have incorrect system settings, the "current time" might reflect that.` },
        { q: `Can I calculate dates in the past?`, a: `Yes, the ${name} supports both past and future dates, allowing you to calculate historical durations or future events.` },
        { q: `Does it exclude public holidays?`, a: `For business day calculations, it typically excludes standard weekends (Sat/Sun). Specific public holidays vary by country and are usually not automatically excluded unless manually adjusted.` }
      ];
    }

    if (tool.category === 'SEO & Dev') {
      return [
        { q: `Can I use the generated output commercially?`, a: `Yes, any code, text, or data generated by the ${name} is yours to use in personal or commercial projects without attribution.` },
        { q: `Is the generated code valid?`, a: `We aim for compliance with standard protocols (JSON, CSS, HTML5). However, always validate generated code in your specific development environment.` },
        { q: `Does the ${name} store my API keys or passwords?`, a: `Never. Input fields for sensitive data are processed strictly in your browser's memory and are wiped instantly upon refreshing the page.` },
        { q: `Is there a limit to the text length?`, a: `While there is no hard limit, extremely large inputs (e.g., megabytes of text) might slow down your browser since processing is done client-side.` }
      ];
    }

    if (tool.category === 'Business') {
      return [
        { q: `Is the ${name} suitable for official accounting?`, a: `This tool is great for quick estimates and quotes. For official ledgers and auditing, please use certified accounting software.` },
        { q: `Does it support multiple currencies?`, a: `The tool works with raw numbers, so it applies to any currency (USD, EUR, INR, etc.) as long as you use the same currency for all input fields.` },
        { q: `Can I print the invoice/result?`, a: `Yes, you can use your browser's "Print" function (Ctrl+P) to save the result as a PDF or print it on paper.` },
        { q: `Does it calculate tax automatically?`, a: `Only if you enter a tax rate. The tool does not automatically know the tax laws of your specific region.` }
      ];
    }

    // Default Fallback
    return [
      { q: `Can I request a new feature for this tool?`, a: `Yes! We are constantly updating Mine Tools. Contact us via our main website to suggest features.` },
      { q: `Why is the result rounded off?`, a: `To improve readability, we often round results to 2 or 4 decimal places. This is standard for most non-scientific applications.` },
      { q: `Is there a limit to the input values?`, a: `We handle standard inputs easily. Extremely large numbers (exceeding 15 digits) might lose precision due to standard JavaScript limitations.` },
      { q: `How fast is the calculation?`, a: `Results are computed instantly (in milliseconds) as you type or click calculate, ensuring a lag-free experience.` }
    ];
  }
}