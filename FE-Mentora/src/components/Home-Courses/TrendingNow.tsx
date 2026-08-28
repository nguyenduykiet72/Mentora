import React from 'react';
import Link from 'next/link';
import { ArrowRight, Code2, Palette, Rocket, Trophy } from 'lucide-react';

const columns = [
  {
    title: 'AI loadout',
    icon: Trophy,
    accent: 'bg-[#ffd829]',
    links: [
      ['ChatGPT workflow', '4,393,788 learners', '/courses/chatgpt'],
      ['Prompt engineering', '1,204,120 learners', '/courses/prompt-engineering'],
      ['AI automation', '956,420 learners', '/courses/ai-automation'],
    ],
  },
  {
    title: 'Development',
    icon: Code2,
    accent: 'bg-[#00d1ff]',
    links: [
      ['Python', '47,951,644 learners', '/courses/python'],
      ['Web Development', '14,041,790 learners', '/courses/web-development'],
      ['Data Science', '7,817,815 learners', '/courses/data-science'],
    ],
  },
  {
    title: 'Creative route',
    icon: Palette,
    accent: 'bg-[#ff2d3f] text-white',
    links: [
      ['Blender', '2,924,000 learners', '/courses/blender'],
      ['Graphic Design', '4,504,892 learners', '/courses/graphic-design'],
      ['UX Design', '2,074,975 learners', '/courses/ux-design'],
    ],
  },
  {
    title: 'Business rank',
    icon: Rocket,
    accent: 'bg-[#151416] text-white',
    links: [
      ['PMP', '2,584,638 learners', '/courses/pmp'],
      ['Microsoft Power BI', '4,960,687 learners', '/courses/power-bi'],
      ['Project Management', '4,005,449 learners', '/courses/project-management'],
    ],
  },
];

const TrendingNow = () => {
  return (
    <section className="mt-16 border-y-2 border-black bg-[#151416] px-4 py-12 text-white">
      <div className="persona-shell">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="persona-kicker">Live board</span>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Trending routes
            </h2>
          </div>
          <Link
            href="/trending-skills"
            className="inline-flex items-center self-start border-2 border-white px-4 py-3 font-black transition-colors hover:bg-white hover:text-black sm:self-end"
          >
            Show all skills
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {columns.map(({ title, icon: Icon, accent, links }) => (
            <div key={title} className="border-2 border-white/35 bg-white p-5 text-black">
              <div className="mb-5 flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center border-2 border-black ${accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-black">{title}</h3>
              </div>

              <div className="space-y-4">
                {links.map(([label, learners, href]) => (
                  <div key={label} className="border-l-4 border-[#ff2d3f] pl-3">
                    <Link
                      href={href}
                      className="group inline-flex items-center font-black text-[#151416] hover:text-[#ff2d3f]"
                    >
                      {label}
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <p className="text-sm font-semibold text-[#6c6870]">{learners}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingNow;
