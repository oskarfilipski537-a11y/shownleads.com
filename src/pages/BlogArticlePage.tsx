import React from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { AppPage } from '../types';

interface BlogArticlePageProps {
  onNavigateHome: () => void;
  onNavigate?: (page: AppPage) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  onNavigateHome,
}) => {
  return (
    <div className="min-h-screen bg-[#07080c] text-[#fffdf9] pt-28 pb-20">
      <div
        className="fixed top-1/4 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20 -z-10"
        style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)' }}
      />
      <div
        className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none opacity-15 -z-10"
        style={{ background: 'radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)' }}
      />

      <article className="max-w-3xl mx-auto px-6 sm:px-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4 py-4 mb-8">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.08em] text-[#8e9aa8] hover:text-[#fffdf9] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#6f879c] font-sans">
            <span className="cursor-pointer hover:text-[#fffdf9]" onClick={onNavigateHome}>
              Home
            </span>
            <span>/</span>
            <span className="text-blue-400 font-medium">Blog</span>
          </div>
        </div>

        {/* Header */}
        <header className="mb-10 pb-8 border-b border-white/[0.08] space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] uppercase tracking-[0.14em] text-blue-300 font-mono font-medium">
            <BookOpen className="w-3.5 h-3.5 text-blue-400" />
            <span>Contractor Guide</span>
          </div>

          <h1 className="font-heading uppercase text-3xl sm:text-5xl text-[#fffdf9] font-normal tracking-[0.02em] leading-[1.08]">
            How Attic Insulation Contractors Can Get More Booked Estimates
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
            <span>By Oskar Jan Filipski</span>
            <span>•</span>
            <time dateTime="2026-11-17">Published 17 November 2026</time>
            <span>•</span>
            <span>ShownLeads</span>
          </div>
        </header>

        {/* Body */}
        <div className="space-y-8 font-sans text-[15px] sm:text-base leading-[1.8] text-gray-300">
          <div className="space-y-4">
            <p>
              Most attic insulation contractors do not have a problem finding people who want a quote. They have a problem with what happens next. You drive to the house, the homeowner is not ready, has no idea what the job costs, or has already booked three other estimates. You lose an hour, then a morning, then a week.
            </p>
            <p>
              This guide explains why that happens and what you can do about it.
            </p>
          </div>

          <section className="space-y-4 pt-2">
            <h2 className="font-heading uppercase text-2xl sm:text-3xl text-[#fffdf9] tracking-[0.02em]">
              Why so many attic insulation estimates go nowhere
            </h2>
            <p>
              An estimate appointment only has value if the person on the other side of the door is able and ready to buy. Three things usually go wrong.
            </p>
            <p>
              First, the homeowner is curious, not committed. They saw an ad, filled in a form and forgot about it by the time you arrive.
            </p>
            <p>
              Second, they have never seen a price. Attic insulation, air sealing and insulation removal are not cheap. If the first time they hear a number is at the kitchen table, many will freeze.
            </p>
            <p>
              Third, there is no commitment on their side. A free appointment costs the homeowner nothing to skip, so some of them do.
            </p>
          </section>

          <section className="space-y-4 pt-2">
            <h2 className="font-heading uppercase text-2xl sm:text-3xl text-[#fffdf9] tracking-[0.02em]">
              What a good estimate appointment looks like
            </h2>
            <p>
              A strong appointment has four things in place before you arrive.
            </p>
            <p>
              The homeowner owns the property and lives in your service area. The home actually needs the work. They understand roughly what a job like theirs costs. They have a reason to show up, such as a small deposit that they have already paid.
            </p>
            <p>
              When those four things are true, the conversation at the door changes. You are no longer convincing someone to take the idea seriously. You are walking the attic, measuring and writing a proposal.
            </p>
          </section>

          <section className="space-y-4 pt-2">
            <h2 className="font-heading uppercase text-2xl sm:text-3xl text-[#fffdf9] tracking-[0.02em]">
              Why price education matters
            </h2>
            <p>
              Many homeowners think insulation will cost a few hundred euros or dollars. When a real quote comes back at several thousand, they feel misled even though nobody did anything wrong.
            </p>
            <p>
              Telling people the typical price range before the appointment filters out those who were never going to buy. It also helps the ones who stay. They arrive having already accepted the range, so the quote is no surprise.
            </p>
          </section>

          <section className="space-y-4 pt-2">
            <h2 className="font-heading uppercase text-2xl sm:text-3xl text-[#fffdf9] tracking-[0.02em]">
              Why a deposit changes behaviour
            </h2>
            <p>
              A deposit does two jobs. It shows the homeowner is serious, and it makes the appointment real to them. People protect time they have paid for.
            </p>
            <p>
              It also protects your schedule. Fewer no shows means fewer wasted trips and more crews working on booked jobs instead of waiting in a truck.
            </p>
          </section>

          <section className="space-y-4 pt-2">
            <h2 className="font-heading uppercase text-2xl sm:text-3xl text-[#fffdf9] tracking-[0.02em]">
              How to build this into your own process
            </h2>
            <p>
              You can do this yourself with a short qualification form or phone call that asks about the property, the problem and the budget range. Explain the price range clearly, and take a deposit when you book the slot.
            </p>
            <p>
              The catch is time. Running the ads, answering every enquiry quickly, qualifying homeowners and chasing deposits takes hours every week when you already have jobs to estimate and crews to manage.
            </p>
            <p>
              If you want qualified, price-educated homeowners booked straight onto your calendar and only want to pay per appointment that shows, we can walk through how our system works for your city.
            </p>
          </section>

          {/* CTA */}
          <div className="mt-12 p-7 sm:p-9 rounded-[24px] bg-[#0c0e17] border border-blue-500/30 shadow-2xl space-y-4">
            <h2 className="font-heading uppercase text-2xl sm:text-3xl text-[#fffdf9] tracking-[0.02em]">
              Ready for more booked estimate appointments?
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Check if your city is available and see how ShownLeads books qualified attic insulation estimates directly on your calendar.
            </p>
            <div className="pt-2">
              <a
                href="https://shownleads-funnel.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.08em] hover:bg-gray-100 hover:scale-[1.02] transition-all shadow-lg shadow-white/10"
              >
                <span>Book a strategy call</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
