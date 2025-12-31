'use client';
import { useState } from 'react';

export default function CaseConverterTool() {
  const [input, setInput] = useState('');

  const toUpperCase = () => input.toUpperCase();
  const toLowerCase = () => input.toLowerCase();
  const toTitleCase = () => input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
  const toSentenceCase = () => input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
  const toCamelCase = () => input.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => index === 0 ? word.toLowerCase() : word.toUpperCase()).replace(/\s+/g, '');
  const toSnakeCase = () => input.toLowerCase().replace(/\s+/g, '_');
  const toKebabCase = () => input.toLowerCase().replace(/\s+/g, '-');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const cases = [
    { name: 'UPPER CASE', fn: toUpperCase },
    { name: 'lower case', fn: toLowerCase },
    { name: 'Title Case', fn: toTitleCase },
    { name: 'Sentence case', fn: toSentenceCase },
    { name: 'camelCase', fn: toCamelCase },
    { name: 'snake_case', fn: toSnakeCase },
    { name: 'kebab-case', fn: toKebabCase },
  ];

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Case Converter</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Convert text between different cases instantly. Support for upper, lower, title, camel, snake, and kebab case.</p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">Enter Text</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type or paste your text here..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 min-h-[150px]"/>
        </div>

        {input && (
          <div className="grid gap-4 sm:grid-cols-2">
            {cases.map((caseType) => {
              const converted = caseType.fn();
              return (
                <div key={caseType.name} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-slate-300">{caseType.name}</h3>
                    <button onClick={() => copyToClipboard(converted)} className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                      Copy
                    </button>
                  </div>
                  <p className="break-words text-white">{converted}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
