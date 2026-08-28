'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Sparkles, Zap } from 'lucide-react';

const Banner = () => {
  return (
    <section className="persona-shell py-8 lg:py-12">
      <div className="persona-panel relative grid min-h-[520px] overflow-hidden bg-[#151416] text-white lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="persona-kicker">Mentora Arcade</span>
            <span className="border-2 border-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
              Skill route unlocked
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-normal text-white sm:text-6xl lg:text-7xl">
            Build your next skill like a main quest.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
            Pick a course path, clear focused lessons, and keep momentum with a learning interface
            that feels bold, fast, and simple to scan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/search"
              className="inline-flex h-12 items-center justify-center border-2 border-black bg-[#ff2d3f] px-6 font-black text-white shadow-[5px_5px_0_#ffd829] transition-transform hover:-translate-y-0.5"
            >
              Explore courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/my-course/learning"
              className="inline-flex h-12 items-center justify-center border-2 border-white px-6 font-black text-white transition-colors hover:bg-white hover:text-black"
            >
              Continue learning
            </Link>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="border-2 border-white/25 bg-white/10 p-4">
              <Zap className="mb-3 h-5 w-5 text-[#ffd829]" />
              <p className="text-2xl font-black">12K+</p>
              <p className="text-sm text-white/65">active learners</p>
            </div>
            <div className="border-2 border-white/25 bg-white/10 p-4">
              <BookOpen className="mb-3 h-5 w-5 text-[#00d1ff]" />
              <p className="text-2xl font-black">480</p>
              <p className="text-sm text-white/65">course routes</p>
            </div>
            <div className="border-2 border-white/25 bg-white/10 p-4">
              <Sparkles className="mb-3 h-5 w-5 text-[#ff2d3f]" />
              <p className="text-2xl font-black">96%</p>
              <p className="text-sm text-white/65">goal clarity</p>
            </div>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden border-t-2 border-white/15 lg:border-l-2 lg:border-t-0">
          <Image
            src="/banner/2.jpg"
            alt="Mentora learning hero"
            fill
            priority
            className="object-cover opacity-80 grayscale-[15%]"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,45,63,0.82),rgba(21,20,22,0.18)_45%,rgba(0,209,255,0.45))]" />
          <div className="absolute bottom-8 left-6 right-6 border-2 border-black bg-[#ffd829] p-5 text-black shadow-[7px_7px_0_#151416] sm:left-10 sm:right-auto sm:max-w-[360px]">
            <p className="text-xs font-black uppercase tracking-[0.16em]">Today focus</p>
            <p className="mt-2 text-2xl font-black leading-tight">
              Finish one mission. Earn the next unlock.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
