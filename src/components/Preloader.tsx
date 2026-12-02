import { Code2, Smartphone, Terminal } from 'lucide-react';
import { DEVELOPER } from '../data/portfolioData';

interface PreloaderProps {
  fading: boolean;
}

export function Preloader({ fading }: PreloaderProps) {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D11] px-6 transition-all duration-400 ${
        fading ? 'opacity-0 -translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Minimal Subtle Grid Halo */}
      <div className="animate-fade-up flex flex-col items-center text-center">
        {/* 3 Minimal Circular Icon Badges */}
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252A36] bg-[#12151C] text-[#9CA3AF]">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3B82F6]/40 bg-[#131C2E] text-[#60A5FA] shadow-lg shadow-blue-950/30">
            <Smartphone className="h-5 w-5" />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252A36] bg-[#12151C] text-[#9CA3AF]">
            <Terminal className="h-4 w-4" />
          </span>
        </div>

        {/* Welcome Typography */}
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
          {DEVELOPER.shortTitle}
        </p>
        <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5F7]">
          Welcome to {DEVELOPER.name.split(' ')[0]}&apos;s Portfolio
        </h2>

        {/* Animated Progress Bar */}
        <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-[#1E222B]">
          <div className="animate-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#F4F5F7]" />
        </div>

        <p className="mt-3 font-mono text-[11px] text-[#6B7280]">
          flutter · dart · bloc/cubit
        </p>
      </div>
    </div>
  );
}
