import type { Metadata } from 'next';
import CaseConverterTool from './components/CaseConverterTool';

export const metadata: Metadata = {
  title: 'Case Converter — Convert Text Case Online',
  description: 'Convert text between different cases instantly. Support for upper, lower, title, sentence, camel, snake, and kebab case.',
  keywords: 'case converter, text case, uppercase, lowercase, camelcase, snake case',
};

const featurePillars = [
  { title: '7 case styles', description: 'Convert to upper, lower, title, sentence, camel, snake, and kebab case.' },
  { title: 'Instant conversion', description: 'See all case variations simultaneously as you type.' },
  { title: 'One-click copy', description: 'Copy any converted text to clipboard with a single click.' },
];

const seoContent = [
  {
    title: 'Why use a case converter',
    body: [
      'Text case conversion is a common task in writing and programming. Different contexts require different text cases. Manually retyping text in different cases is time-consuming and error-prone. A case converter automates this process, saving time and ensuring accuracy.',
      'Programming requires specific naming conventions. Variables use camelCase, constants use UPPER_CASE, and CSS classes use kebab-case. Converting between these formats manually is tedious. Case converters make following naming conventions effortless.',
      'Content creation needs proper capitalization. Titles use title case, sentences use sentence case. Fixing capitalization errors in large texts is laborious. Case converters instantly correct capitalization across entire documents.',
      'Data processing often requires case normalization. Databases may need consistent casing for searches. APIs might require specific case formats. Case converters prepare data for these requirements quickly.',
      'Accessibility and readability depend on proper casing. All caps text is harder to read. Proper sentence case improves comprehension. Case converters help create more readable content.',
    ],
  },
  {
    title: 'Understanding different text cases',
    body: [
      'Upper case converts all letters to capitals. UPPER CASE is useful for constants, acronyms, and emphasis. However, overuse reduces readability. Use upper case sparingly for maximum impact.',
      'Lower case converts all letters to lowercase. lower case is standard for most text. It is easiest to read for body content. Programming uses lowercase for many identifiers.',
      'Title case capitalizes the first letter of each word. Title Case is standard for headings and titles. Not all words capitalize in strict title case - articles and short prepositions often stay lowercase.',
      'Sentence case capitalizes only the first letter. Sentence case is standard for regular sentences. It is the most natural and readable format for body text.',
      'camelCase removes spaces and capitalizes each word except the first. camelCase is standard for JavaScript and Java variables. It creates readable multi-word identifiers without spaces.',
      'snake_case uses underscores instead of spaces. snake_case is common in Python, Ruby, and databases. It maintains readability while avoiding spaces.',
      'kebab-case uses hyphens instead of spaces. kebab-case is standard for URLs and CSS classes. It is URL-friendly and easy to read.',
    ],
  },
  {
    title: 'Common case converter use cases',
    body: [
      'Variable naming uses case conversion. Developers convert descriptions to proper variable names. Using a [Case Converter] transforms "user first name" to "userFirstName" or "user_first_name" instantly.',
      'URL slug creation requires kebab-case. Blog post titles convert to URL-friendly slugs. "How to Use Case Converter" becomes "how-to-use-case-converter" for clean URLs.',
      'Database column naming follows conventions. SQL databases often use snake_case. Converting field names to proper format ensures consistency across database schemas.',
      'CSS class naming uses kebab-case. Component names convert to CSS classes. "Primary Button" becomes "primary-button" for stylesheets.',
      'Content formatting fixes capitalization. Pasted text from various sources has inconsistent casing. Case converters normalize text to proper sentence or title case quickly.',
    ],
  },
  {
    title: 'Best practices for text case',
    body: [
      'Follow language-specific conventions. JavaScript uses camelCase, Python uses snake_case. Consistency with language conventions improves code readability and maintainability.',
      'Use title case correctly for headings. Not all words capitalize in proper title case. Articles (a, an, the), coordinating conjunctions (and, but, or), and short prepositions (in, on, at) typically stay lowercase unless they start the title.',
      'Avoid all caps for body text. ALL CAPS TEXT IS HARDER TO READ. Use upper case sparingly for acronyms, constants, or emphasis. Proper sentence case improves readability significantly.',
      'Be consistent within projects. Choose naming conventions and stick to them. Mixing camelCase and snake_case in the same codebase creates confusion. Consistency aids understanding.',
      'Consider readability over brevity. While abbreviations save characters, they reduce clarity. Use case converters to create readable multi-word identifiers in appropriate formats.',
    ],
  },
];

const faqs = [
  { question: 'What is the difference between camelCase and PascalCase?', answer: 'camelCase starts with a lowercase letter (myVariable), while PascalCase starts with uppercase (MyClass). PascalCase is also called UpperCamelCase.' },
  { question: 'When should I use snake_case vs kebab-case?', answer: 'Use snake_case for programming (Python, Ruby, SQL). Use kebab-case for URLs, CSS classes, and file names. Both are readable, but context determines the choice.' },
  { question: 'Does the converter handle special characters?', answer: 'The converter works with letters and spaces. Special characters remain unchanged. For programming identifiers, remove special characters before conversion.' },
  { question: 'Can I convert multiple paragraphs at once?', answer: 'Yes. The converter processes all text in the input field, including multiple lines and paragraphs.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">Case Converter</a>
            <p className="text-sm text-slate-400">Convert text case</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <CaseConverterTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[Case Converter\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[Case Converter]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/case-converter" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">Case Converter</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
