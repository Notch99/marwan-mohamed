import { useState } from 'react';
import { Copy, Check, ArrowRight } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';

const DART_CODE = `class MarwanMohamed extends FlutterDeveloper {
  final String role = 'Junior Mobile Developer';
  final String location = 'Cairo, Egypt';
  final List<String> training = ['DEPI', 'GDG on Campus'];
  final List<String> stack = [
    'Flutter', 'Dart', 'BLoC/Cubit', 'Firebase', 'Supabase',
  ];

  Future<void> build(Idea idea) async {
    final ui = await craftWidgets(idea);
    return shipWithCleanCode(ui);
  }
}`;

export function HeroSection() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DART_CODE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="border-b border-[#1E222B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3.5">
              <img
                src={DEVELOPER.avatarPath}
                alt={DEVELOPER.name}
                className="h-14 w-14 rounded-full border border-[#2A303D] object-cover object-top"
              />
              <div>
                <p className="text-base font-bold text-[#F4F5F7]">{DEVELOPER.name}</p>
                <p className="mt-0.5 inline-flex items-center gap-2 text-xs text-[#9CA3AF]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{DEVELOPER.availability}</span>
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.12] text-[#F4F5F7]">
              {DEVELOPER.headline}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
              {DEVELOPER.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#apps"
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] px-6 py-3 text-sm font-semibold text-[#0B0D11] transition hover:bg-white"
              >
                <span>See my apps</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#2A303D] bg-[#12151C] px-6 py-3 text-sm font-semibold text-[#F4F5F7] transition hover:border-[#4B5563] hover:bg-[#171B24]"
              >
                <span>Get in touch</span>
              </a>
            </div>
          </div>

          {/* Right Column: about_me.dart + 2 quick info cards */}
          <div className="lg:col-span-6 space-y-3.5">
            <div className="overflow-hidden rounded-2xl border border-[#222631] bg-[#11141B] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1E222B] bg-[#0D1016] px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F4B]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F4B]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3A3F4B]" />
                  </div>
                  <span className="font-mono text-xs text-[#9CA3AF]">about_me.dart</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 rounded-md border border-[#252A36] bg-[#161A23] px-2 py-1 font-mono text-[10px] text-[#9CA3AF] transition hover:text-white"
                >
                  {copiedCode ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-[12px] sm:text-[12.5px] leading-[1.65]">
                <code>
                  <span className="text-[#60A5FA]">class</span>{' '}
                  <span className="text-[#F4F5F7] font-semibold">MarwanMohamed</span>{' '}
                  <span className="text-[#60A5FA]">extends</span>{' '}
                  <span className="text-[#93C5FD]">FlutterDeveloper</span> {'{\n'}
                  {'  '}<span className="text-[#60A5FA]">final</span>{' '}
                  <span className="text-[#93C5FD]">String</span> role ={' '}
                  <span className="text-[#A5F3FC]">&apos;Junior Mobile Developer&apos;</span>;{'\n'}
                  {'  '}<span className="text-[#60A5FA]">final</span>{' '}
                  <span className="text-[#93C5FD]">String</span> location ={' '}
                  <span className="text-[#A5F3FC]">&apos;Cairo, Egypt&apos;</span>;{'\n'}
                  {'  '}<span className="text-[#60A5FA]">final</span>{' '}
                  <span className="text-[#93C5FD]">List&lt;String&gt;</span> training = [
                  <span className="text-[#A5F3FC]">&apos;DEPI&apos;</span>,{' '}
                  <span className="text-[#A5F3FC]">&apos;GDG on Campus&apos;</span>];{'\n'}
                  {'  '}<span className="text-[#60A5FA]">final</span>{' '}
                  <span className="text-[#93C5FD]">List&lt;String&gt;</span> stack = [{'\n'}
                  {'    '}<span className="text-[#A5F3FC]">&apos;Flutter&apos;</span>,{' '}
                  <span className="text-[#A5F3FC]">&apos;Dart&apos;</span>,{' '}
                  <span className="text-[#A5F3FC]">&apos;BLoC/Cubit&apos;</span>,{' '}
                  <span className="text-[#A5F3FC]">&apos;Firebase&apos;</span>,{' '}
                  <span className="text-[#A5F3FC]">&apos;Supabase&apos;</span>,{'\n'}
                  {'  '}];{'\n\n'}
                  {'  '}<span className="text-[#93C5FD]">Future&lt;void&gt;</span>{' '}
                  <span className="text-[#F4F5F7]">build</span>(Idea idea){' '}
                  <span className="text-[#60A5FA]">async</span> {'{\n'}
                  {'    '}<span className="text-[#60A5FA]">final</span> ui ={' '}
                  <span className="text-[#60A5FA]">await</span>{' '}
                  craftWidgets(idea);{'\n'}
                  {'    '}<span className="text-[#60A5FA]">return</span>{' '}
                  shipWithCleanCode(ui);{'\n'}
                  {'  }'}{'\n'}
                  {'}'}
                </code>
              </pre>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#222631] bg-[#12151C] p-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                  {DEVELOPER.currently.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F4F5F7]">
                  {DEVELOPER.currently.value}
                </p>
              </div>

              <a
                href="#sikka-app"
                className="group rounded-2xl border border-[#263659] bg-[#131C2E] p-4 transition hover:border-[#3B82F6]/60"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                  {DEVELOPER.recentHighlight.label}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#F4F5F7]">
                    {DEVELOPER.recentHighlight.value}
                  </p>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#60A5FA] transition group-hover:translate-x-0.5" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Metrics Row */}
        <div className="mt-12 grid gap-6 border-t border-[#1E222B] pt-8 sm:grid-cols-3">
          {DEVELOPER.metrics.map((m) => (
            <div key={m.value}>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7]">
                {m.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF]">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Domain Strip */}
      <div className="border-t border-[#1E222B] bg-[#0E1117]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 sm:px-6 py-4 text-xs sm:text-sm font-medium text-[#9CA3AF]">
          {DEVELOPER.domains.map((domain, idx) => (
            <span key={domain} className="inline-flex items-center gap-4">
              {idx > 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />}
              <span>{domain}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
