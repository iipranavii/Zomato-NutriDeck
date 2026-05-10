/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { 
  ArrowDown, 
  ShieldCheck, 
  Gamepad2, 
  CheckCircle2, 
  Lightbulb, 
  Lock, 
  ScanLine, 
  HeartHandshake, 
  Zap, 
  Timer,
  Sparkles,
  LayoutGrid,
  CheckCircle,
  Gift,
  Heart,
  Box,
  Smartphone,
  Mail,
  Linkedin
} from 'lucide-react';

export default function App() {
  useEffect(() => {
    function reveal() {
      const reveals = document.querySelectorAll(".reveal");
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add("active");
        }
      }
    }
    window.addEventListener("scroll", reveal);
    reveal(); // Initial check
    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-[#F2F4F7]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-fredoka font-bold text-2xl tracking-tight flex items-center gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Zomato_Logo.svg" alt="Zomato" className="h-5 md:h-6" />
            <span className="text-[#2B2D33] border-l-2 border-[#F2F4F7] pl-3 ml-1">Nutri<span
                    className="text-[#FF4E4E]">•</span>Deck</span>
          </div>
          <div className="hidden md:flex gap-6 text-base font-bold text-[#2B2D33]/60">
            <a href="#context" className="hover:text-[#FF4E4E] transition-colors">The Gap</a>
            <a href="#solution" className="hover:text-[#FF4E4E] transition-colors">Solution</a>
            <a href="#flows" className="hover:text-[#FF4E4E] transition-colors">UX Flows</a>
            <a href="#flow-diagram" className="hover:text-[#FF4E4E] transition-colors">Map</a>
            <a href="#guidelines" className="hover:text-[#FF4E4E] transition-colors">Visuals</a>
            <a href="#guardrails" className="hover:text-[#FF4E4E] transition-colors">Guardrails</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 min-h-[85vh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#2DBE60]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-[#FFB84D]/10 rounded-full blur-3xl"></div>

        <div className="absolute top-32 left-[15%] text-6xl opacity-80 animate-bounce" style={{ animationDuration: '3s' }}>🍎</div>
        <div className="absolute bottom-32 left-[20%] text-6xl opacity-80 animate-bounce" style={{ animationDuration: '4s' }}>🥑</div>
        <div className="absolute top-40 right-[15%] text-6xl opacity-80 animate-bounce" style={{ animationDuration: '3.5s' }}>🥕</div>
        <div className="absolute bottom-40 right-[20%] text-6xl opacity-80 animate-bounce" style={{ animationDuration: '4.5s' }}>🫐</div>

        <div className="max-w-4xl mx-auto text-center reveal relative z-10">
          <h1 className="text-5xl md:text-8xl font-fredoka font-bold tracking-tight mb-6 text-[#2B2D33] leading-tight">
            <span className="whitespace-nowrap">Gamified Nutritional</span> <br />
            <span className="text-[#FF4E4E]">Accountability.</span>
          </h1>
          <div className="mb-10 flex flex-col items-center">
            <p className="text-3xl md:text-4xl font-fredoka font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF4E4E] via-[#FFB84D] to-[#FF4E4E] mb-6 inline-block pb-1">
              Pranav's Design Assignment
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
              <a href="mailto:pranavgoel2012@gmail.com" 
                className="flex items-center gap-2 text-[#2B2D33]/80 hover:text-white hover:bg-[#FF4E4E] hover:border-[#FF4E4E] transition-all font-semibold bg-white px-5 py-2.5 rounded-full border border-[#F2F4F7] shadow-sm hover:shadow-md group">
                <Mail className="w-5 h-5 text-[#FF4E4E] group-hover:text-white transition-colors" />
                pranavgoel2012@gmail.com
              </a>
              <a href="https://linkedin.com/in/iipranavii" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#2B2D33]/80 hover:text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-all font-semibold bg-white px-5 py-2.5 rounded-full border border-[#F2F4F7] shadow-sm hover:shadow-md group">
                <Linkedin className="w-5 h-5 text-[#0077b5] group-hover:text-white transition-colors" />
                iipranavii
              </a>
            </div>
          </div>
          <a href="#context"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#FF4E4E] text-white rounded-full font-bold text-lg hover:bg-red-600 transition-all shadow-md hover:-translate-y-1">
            Read Case Study
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* The Contextual Gap */}
      <section id="context" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto reveal">
          <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-16 text-center text-[#2B2D33]">The Contextual Gap</h2>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Parent Persona */}
            <div className="bg-white p-10 rounded-[32px] shadow-sm border border-[#F2F4F7] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#6C63FF]/5 rounded-bl-[100px]"></div>
              <div className="w-16 h-16 bg-[#6C63FF]/10 text-[#6C63FF] rounded-3xl flex items-center justify-center mb-8">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-fredoka font-bold mb-6 text-[#2B2D33]">The Parent</h3>
              <ul className="space-y-5 text-[#2B2D33]/80 font-medium text-lg">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#6C63FF] shrink-0 fill-[#6C63FF]/20" />
                  <span>Driven by long-term health and time efficiency.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#6C63FF] shrink-0 fill-[#6C63FF]/20" />
                  <span>Needs low-effort monitoring systems.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#6C63FF] shrink-0 fill-[#6C63FF]/20" />
                  <span>Wants to avoid daily dinner-table conflict.</span>
                </li>
              </ul>
            </div>

            {/* Child Persona */}
            <div className="bg-white p-10 rounded-[32px] shadow-sm border border-[#F2F4F7] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB84D]/5 rounded-bl-[100px]"></div>
              <div className="w-16 h-16 bg-[#FFB84D]/10 text-[#FFB84D] rounded-3xl flex items-center justify-center mb-8">
                <Gamepad2 className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-fredoka font-bold mb-6 text-[#2B2D33]">The Child</h3>
              <ul className="space-y-5 text-[#2B2D33]/80 font-medium text-lg">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#FFB84D] shrink-0 fill-[#FFB84D]/20" />
                  <span>Driven by visual appeal, autonomy, and fun.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#FFB84D] shrink-0 fill-[#FFB84D]/20" />
                  <span>Highly values peer validation and social play.</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#FFB84D] shrink-0 fill-[#FFB84D]/20" />
                  <span>Does not understand abstract "macros" or data.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 bg-white shadow-sm border-2 border-[#FF4E4E]/20 p-8 rounded-[32px] text-center max-w-4xl mx-auto flex items-center justify-center gap-6">
            <div className="w-16 h-16 bg-[#FF4E4E]/10 text-[#FF4E4E] rounded-full flex items-center justify-center shrink-0">
              <Lightbulb className="w-8 h-8 fill-[#FF4E4E]/20" />
            </div>
            <p className="text-2xl font-fredoka font-semibold text-[#2B2D33] text-left">
              Nutrition must be translated into a currency children inherently understand—<span
                className="text-[#FF4E4E]">play and progression.</span>
            </p>
          </div>
        </div>
      </section>

      {/* The Final Solution */}
      <section id="solution" className="py-24 px-6 bg-[#2B2D33] text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#6C63FF]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto reveal relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-white font-bold text-sm mb-6 uppercase tracking-widest">The Nutrition System</span>
            <h2 className="text-5xl md:text-6xl font-fredoka font-bold mb-6">Nutri-Deck Stats</h2>
            <p className="text-2xl text-[#E6E9EF]/80 max-w-3xl mx-auto font-medium leading-relaxed">
              A collectible system that translates daily meals into elemental cards. One dominant stat is always highlighted.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-[32px] shadow-md relative transition-transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-[#8E67EF]/10 rounded-full flex items-center justify-center mb-4 border-[4px] border-white shadow-sm text-4xl">💪🏽</div>
                <h3 className="text-3xl font-fredoka font-bold text-[#2B2D33] mb-2">Protein</h3>
                <p className="text-[#2B2D33]/60 font-semibold">Builds & Repairs</p>
              </div>
              <div className="bg-[#FFF8F0] rounded-2xl p-6 text-center border border-[#E6E9EF]">
                <p className="text-[#2B2D33]/60 font-bold mb-3 text-sm uppercase tracking-wide">Translates to</p>
                <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full font-bold bg-[#8E67EF]/10 text-[#8E67EF] text-lg mx-auto">
                  <Zap className="w-5 h-5 fill-[#8E67EF]" />
                  Attack Power
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] shadow-md relative transition-transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-[#6BC877]/10 rounded-full flex items-center justify-center mb-4 border-[4px] border-white shadow-sm text-4xl">🥦</div>
                <h3 className="text-3xl font-fredoka font-bold text-[#2B2D33] mb-2">Fiber</h3>
                <p className="text-[#2B2D33]/60 font-semibold">Supports Digestion</p>
              </div>
              <div className="bg-[#FFF8F0] rounded-2xl p-6 text-center border border-[#E6E9EF]">
                <p className="text-[#2B2D33]/60 font-bold mb-3 text-sm uppercase tracking-wide">Translates to</p>
                <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full font-bold bg-[#6BC877]/10 text-[#6BC877] text-lg mx-auto">
                  <ShieldCheck className="w-5 h-5 fill-[#6BC877]" />
                  Defense Shield
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] shadow-md relative transition-transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-[#FFB566]/10 rounded-full flex items-center justify-center mb-4 border-[4px] border-white shadow-sm text-4xl">🌾</div>
                <h3 className="text-3xl font-fredoka font-bold text-[#2B2D33] mb-2">Carbs</h3>
                <p className="text-[#2B2D33]/60 font-semibold">Gives Energy</p>
              </div>
              <div className="bg-[#FFF8F0] rounded-2xl p-6 text-center border border-[#E6E9EF]">
                <p className="text-[#2B2D33]/60 font-bold mb-3 text-sm uppercase tracking-wide">Translates to</p>
                <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full font-bold bg-[#FFB566]/10 text-[#FFB566] text-lg mx-auto">
                  <Timer className="w-5 h-5 fill-[#FFB566]" />
                  Speed & Energy
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-[32px] text-center max-w-4xl mx-auto">
            <p className="text-xl font-medium leading-relaxed">
              <strong className="text-[#FFB84D] font-fredoka text-2xl mb-2 block">The Balance Mechanic</strong>
              Junk food does not yield a "bad" card, but rather an <span className="text-[#FF4E4E] font-bold">unbalanced</span> one (e.g., High Speed, Zero Defense). To defeat the weekly boss in Co-op, kids must eat balanced meals.
            </p>
          </div>
        </div>
      </section>

      {/* High Fidelity Flows */}
      <section id="flows" className="py-24 px-6 bg-[#FFF8F0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 reveal">
            <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-4 text-[#2B2D33]">Application Examples</h2>
            <p className="text-xl text-[#2B2D33]/60 font-medium">Delightful, smooth, purposeful, and non-distracting.</p>
          </div>

          {/* The Cards System */}
          <div className="mb-32 reveal">
            <div className="text-center mb-10">
              <h3 className="text-4xl font-fredoka font-bold mb-4 text-[#2B2D33]">The Nutri-Cards System</h3>
              <p className="text-[#2B2D33]/70 font-medium text-lg max-w-2xl mx-auto">Real meals transformed into collectible cards. Rarity and stats are based on nutritional balance, ensuring every child can play regardless of meal cost.</p>
            </div>
            <div className="rounded-[32px] overflow-hidden shadow-md border border-[#E6E9EF] bg-white">
              <img src="/nutricards.png" alt="The Nutri-Cards Collection" className="w-full h-auto object-cover" />
            </div>
          </div>

          {/* Flow 1: Card Reveal */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32 reveal">
            <div className="order-2 md:order-1 flex justify-center">
              <img src="/card_reveal.png" alt="Card Reveal Animation" className="max-w-sm w-full h-auto drop-shadow-2xl rounded-[40px] border-4 border-white" />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FFB84D] text-white font-fredoka font-bold text-xl mb-8 shadow-sm">1</div>
              <h3 className="text-4xl font-fredoka font-bold mb-6 text-[#2B2D33]">The Reveal Experience</h3>
              <p className="text-[#2B2D33]/70 font-medium text-lg mb-6 leading-relaxed">
                Once a meal is verified, the child is rewarded instantly with a high-delight card reveal animation. This instant gratification turns eating healthy into a magical moment rather than a chore.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E6E9EF] shadow-sm">
                  <div className="bg-[#FFF8F0] p-3 rounded-xl"><Sparkles className="w-5 h-5 text-[#FFB84D]" /></div>
                  <span className="font-bold text-[#2B2D33]">High-delight animations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Flow 2: Collection Dashboard */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32 reveal">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#2DBE60] text-white font-fredoka font-bold text-xl mb-8 shadow-sm">2</div>
              <h3 className="text-4xl font-fredoka font-bold mb-6 text-[#2B2D33]">Kids' Collection Hub</h3>
              <p className="text-[#2B2D33]/70 font-medium text-lg mb-6 leading-relaxed">
                A safe, gamified space where children can view their collected cards, track their daily goals (like "Increase Fiber"), and organize their deck by elemental stats.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E6E9EF] shadow-sm">
                  <div className="bg-[#FFF8F0] p-3 rounded-xl"><LayoutGrid className="w-5 h-5 text-[#2DBE60]" /></div>
                  <span className="font-bold text-[#2B2D33]">Easy sorting by food groups</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <img src="/nutri_deck.png" alt="Kids Collection Deck" className="max-w-sm w-full h-auto drop-shadow-2xl rounded-[40px] border-4 border-white" />
            </div>
          </div>

          {/* Flow 3: Parent Dashboard */}
          <div className="grid md:grid-cols-2 gap-16 items-center reveal">
            <div className="order-2 md:order-1 flex justify-center">
              <img src="/parent_dashboard.png" alt="Parent Dashboard" className="max-w-sm w-full h-auto drop-shadow-2xl rounded-[40px] border-4 border-white" />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#6C63FF] text-white font-fredoka font-bold text-xl mb-8 shadow-sm">3</div>
              <h3 className="text-4xl font-fredoka font-bold mb-6 text-[#2B2D33]">The Parent Dashboard</h3>
              <p className="text-[#2B2D33]/70 font-medium text-lg mb-6 leading-relaxed">
                A frictionless control center for parents. Track healthy streaks, quickly approve pending meal scans, and unlock real-world Zomato rewards without daily dinner-table arguments.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E6E9EF] shadow-sm">
                  <div className="bg-[#FFF8F0] p-3 rounded-xl"><CheckCircle className="w-5 h-5 text-[#6C63FF]" /></div>
                  <span className="font-bold text-[#2B2D33]">One-tap meal approvals</span>
                </div>
                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-[#E6E9EF] shadow-sm">
                  <div className="bg-[#FFF8F0] p-3 rounded-xl"><Gift className="w-5 h-5 text-[#FF4E4E]" /></div>
                  <span className="font-bold text-[#2B2D33]">Reward tracking & milestones</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flow Diagram (Figma Jam Embed Placeholder) */}
      <section id="flow-diagram" className="py-24 px-6 bg-white relative">
        <div className="max-w-6xl mx-auto reveal">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-4 text-[#2B2D33]">Flow Diagram</h2>
            <p className="text-xl text-[#2B2D33]/60 font-medium">The user happy case journey.</p>
          </div>
          
          <div className="bg-[#FFF8F0] rounded-[40px] shadow-sm border border-[#E6E9EF] overflow-hidden aspect-video relative">
             <iframe 
               className="absolute inset-0 w-full h-full border-0" 
               src="https://embed.figma.com/board/Fie8J9nLQFpuNc3o0jcWvb/Zomato-Nutri-Deck-Happy-Flow?node-id=0-1&embed-host=share" 
               allowFullScreen 
             />
          </div>
        </div>
      </section>

      {/* Brand & Visual Guidelines */}
      <section id="guidelines" className="py-24 px-6 bg-[#2B2D33] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto reveal">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-4 text-white">Visual Guidelines</h2>
            <p className="text-xl text-[#E6E9EF]/60 font-medium">The Nutri-Deck design system and brand identity.</p>
          </div>
          
          <div className="bg-white/5 rounded-[40px] p-2 md:p-8 border border-white/10 relative">
            <div className="absolute inset-0 bg-white/5 blur-xl rounded-[40px]"></div>
            
            <div className="relative z-10 bg-[#1A1A1A] rounded-[32px] overflow-hidden content-center flex flex-col items-center justify-center min-h-[500px]">
              {/* Fallback instructions if image not uploaded */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-[#2B2D33]">
                <Sparkles className="w-12 h-12 text-[#FFB84D] mb-4" />
                <h3 className="text-2xl font-bold font-fredoka text-white mb-2">Upload Visual Guidelines</h3>
                <p className="text-white/60 font-medium max-w-sm">
                  Please upload your guidelines image to the <code className="bg-black/30 px-2 py-1 rounded text-[#FFB84D]">public/</code> folder as <code className="bg-black/30 px-2 py-1 rounded text-[#FFB84D]">brand_guidelines.png</code> to see it here.
                </p>
              </div>
              
              {/* The Actual Image (Will overlay the message once uploaded) */}
              <img src="/brand_guidelines.png" alt="Nutri-Deck Visual Guidelines" className="w-full h-auto shadow-2xl relative z-10" onError={(e) => (e.currentTarget.style.opacity = '0')} onLoad={(e) => (e.currentTarget.style.opacity = '1')} />
            </div>
          </div>
        </div>
      </section>

      {/* Supplementary Feature: Zomato "Kids Mode" */}
      <section id="kids-mode" className="py-24 px-6 bg-gradient-to-b from-white to-[#F2F4F7]/50 relative border-b border-[#F2F4F7]">
        <div className="max-w-6xl mx-auto reveal grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 flex justify-center items-center w-full">
             <img src="/kids_mode.png" alt="Zomato Kids Mode" className="w-full max-w-[420px] h-auto object-contain rounded-[32px] shadow-2xl border border-[#F2F4F7]" />
          </div>
          
          <div className="order-1 md:order-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white text-[#2DBE60] mb-6 shadow-sm border border-[#F2F4F7]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-6 text-[#2B2D33]">Zomato "Kids Mode"</h2>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2DBE60]/10 text-[#2DBE60] font-bold text-xs rounded-full uppercase tracking-wider mb-8">
               Supplementary Feature
            </div>
            
            <p className="text-[#2B2D33]/70 font-medium text-lg mb-8 leading-relaxed">
              A foundational safety feature that enables the Nutri-Deck experience by creating a safe, curated space within the main app.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-[#F2F4F7] flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-[#6C63FF]" />
                </div>
                <div>
                  <h4 className="font-header font-bold text-[#2B2D33] text-lg">The Walled Garden</h4>
                  <p className="text-[#2B2D33]/70 font-medium">A passcode-protected toggle within the main Zomato app. It creates a safe, curated environment that displays only parent-approved, healthy meal options using a richer, child-friendly UI.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-[#F2F4F7] flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-[#FFB84D]" />
                </div>
                <div>
                  <h4 className="font-header font-bold text-[#2B2D33] text-lg">UX Value</h4>
                  <p className="text-[#2B2D33]/70 font-medium">It removes the temptation of junk food entirely, allowing the child to feel empowered to "order whatever they want" without the parent needing to micromanage the screen. It serves as the safe foundation where the Nutri-Deck game lives.</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Exploring the Solution Space */}
      <section id="exploring-solutions" className="py-24 px-6 bg-[#FFF8F0] relative">
        <div className="max-w-6xl mx-auto reveal">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-4 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] font-bold text-sm mb-6 uppercase tracking-widest">Iterative Process</span>
            <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-4 text-[#2B2D33]">Exploring the Solution Space</h2>
            <p className="text-xl text-[#2B2D33]/60 font-medium max-w-3xl mx-auto">Before arriving at Nutri-Deck, several promising concepts were evaluated and parked to ensure we hit the right balance of engagement and feasibility.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Concept 1 */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-[#F2F4F7] flex flex-col h-full transition-all hover:shadow-md hover:-translate-y-1">
              <div className="w-14 h-14 bg-[#FFB84D]/10 text-[#FFB84D] rounded-2xl flex items-center justify-center mb-6">
                <Box className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-fredoka font-bold mb-4 text-[#2B2D33]">Blinkit "Build-a-Box"</h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-[#FFB84D] mb-3">The Concept</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FFB84D] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">A digital bento box integrated directly into the Blinkit app.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FFB84D] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Empowers kids to construct their own meals from fresh, parent-approved ingredients.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FFB84D] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Gamifies the selection process and leverages 10-minute delivery for instant physical gratification.</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-auto space-y-4 pt-6 border-t border-[#F2F4F7]">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-[#FF4E4E] mb-3">Why it was parked</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Solves meal-prep friction for parents, but lacks motivation <span className="font-bold text-[#2B2D33]">during</span> actual consumption.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">The unboxing novelty fades quickly without a long-term retention loop.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Fails to fundamentally resolve the core behavioral issue of picky eating.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Concept 2 */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-[#F2F4F7] flex flex-col h-full transition-all hover:shadow-md hover:-translate-y-1">
              <div className="w-14 h-14 bg-[#2DBE60]/10 text-[#2DBE60] rounded-2xl flex items-center justify-center mb-6">
                <Smartphone className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-fredoka font-bold mb-4 text-[#2B2D33]">AR Plate Scanner</h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-[#2DBE60] mb-3">The Concept</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2DBE60] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">An immersive augmented reality feature operating through the device camera.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2DBE60] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Healthy food items glow with magical auras directly on the physical dinner plate.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2DBE60] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Triggers animated characters that interact with the meal to encourage real-time consumption.</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-auto space-y-4 pt-6 border-t border-[#F2F4F7]">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-[#FF4E4E] mb-3">Why it was parked</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">High technical overhead excludes families using mid-tier devices (violating accessibility).</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Visual engagement suffers from rapid novelty decay without a deep game economy.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF4E4E] mt-2.5 shrink-0"></div>
                      <span className="text-[#2B2D33]/80 font-medium leading-relaxed">Struggles to translate short-term excitement into lasting planetary or dietary habits.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guardrails */}
      <section id="guardrails" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto reveal">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-4 text-[#2B2D33]">Design Guardrails</h2>
            <p className="text-xl text-[#2B2D33]/60 font-medium">Safe, soft, and accessible for every child.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#FFF8F0] p-8 rounded-[32px] border border-[#F2F4F7] transition-all hover:shadow-md">
              <div className="w-14 h-14 bg-white shadow-sm text-[#6C63FF] rounded-2xl flex items-center justify-center mb-6">
                <Lock className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-fredoka font-bold mb-4 text-[#2B2D33]">Privacy & COPPA</h4>
              <p className="text-[#2B2D33]/70 font-medium leading-relaxed text-lg">Children under 13 cannot manage
                social profiles. Friend additions must be mediated by parents via secure, external links.</p>
            </div>

            <div className="bg-[#FFF8F0] p-8 rounded-[32px] border border-[#F2F4F7] transition-all hover:shadow-md">
              <div className="w-14 h-14 bg-white shadow-sm text-[#FFB84D] rounded-2xl flex items-center justify-center mb-6">
                <ScanLine className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-fredoka font-bold mb-4 text-[#2B2D33]">AI Limitations</h4>
              <p className="text-[#2B2D33]/70 font-medium leading-relaxed text-lg">Computer vision struggles with
                mixed Indian meals. Capture must be multimodal (Image + Voice), followed by parental
                verification.</p>
            </div>

            <div className="bg-[#FFF8F0] p-8 rounded-[32px] border border-[#F2F4F7] transition-all hover:shadow-md">
              <div className="w-14 h-14 bg-white shadow-sm text-[#2DBE60] rounded-2xl flex items-center justify-center mb-6">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <h4 className="text-2xl font-fredoka font-bold mb-4 text-[#2B2D33]">Zero-Shaming</h4>
              <p className="text-[#2B2D33]/70 font-medium leading-relaxed text-lg">Rewards focus on nutritional
                balance, not financial cost. A home-cooked meal yields a reward equal to an expensive delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-[#2B2D33] py-16 text-center border-t border-[#F2F4F7]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="w-6 h-6 fill-[#2DBE60] text-[#2DBE60]" />
          </div>
          <h3 className="font-fredoka font-bold text-2xl mb-2 text-[#2DBE60]">Good Food. Strong Kids. Happy Future.</h3>
          
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 mb-8">
            <a href="mailto:pranavgoel2012@gmail.com" className="flex items-center gap-2 text-[#2B2D33]/60 hover:text-[#FF4E4E] transition-colors font-medium bg-[#FFF8F0] px-4 py-2 rounded-full hover:shadow-sm">
              <Mail className="w-4 h-4 text-[#FF4E4E]" />
              pranavgoel2012@gmail.com
            </a>
            <a href="https://linkedin.com/in/iipranavii" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#2B2D33]/60 hover:text-[#0077b5] transition-colors font-medium bg-[#F0F6FF] px-4 py-2 rounded-full hover:shadow-sm">
              <Linkedin className="w-4 h-4 text-[#0077b5]" />
              iipranavii
            </a>
          </div>

          <p className="text-[#2B2D33]/50 font-bold uppercase tracking-widest text-xs">Design Assignment Case Study • Zomato District</p>
        </div>
      </footer>
    </div>
  );
}
