import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail } from 'lucide-react';
import { SpacecraftBackground } from './components/SpacecraftBackground';
import { OWNER, PROJECTS, SKILL_CATEGORIES } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const IMG_WIDTH = 564;
const IMG_HEIGHT = 1000;
const EMITTER = { x: 300.0, y: 609.0 };
const TIP = { x: 502.84, y: 219.5 };

export default function App() {
  const [heroIgnition, setHeroIgnition] = useState(0);
  const [vaderVis, setVaderVis] = useState(1);
  const [logoReveal, setLogoReveal] = useState(0);

  const saberAudioRef = useRef<HTMLAudioElement | null>(null);
  const prevIgnitedRef = useRef(false);
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    const audio = new Audio('./audio/lightsaber-ignite.mp3');
    audio.preload = 'auto';
    audio.volume = 0.85;
    saberAudioRef.current = audio;

    // Unlock audio cleanly on first user gesture if browser autoplay policy blocked scroll-only playback
    const unlockAudio = () => {
      if (!saberAudioRef.current) return;
      if (pendingPlayRef.current && prevIgnitedRef.current) {
        pendingPlayRef.current = false;
        saberAudioRef.current.currentTime = 0;
        saberAudioRef.current.play().catch(() => {});
      } else {
        saberAudioRef.current.muted = true;
        saberAudioRef.current
          .play()
          .then(() => {
            if (!saberAudioRef.current) return;
            saberAudioRef.current.pause();
            saberAudioRef.current.currentTime = 0;
            saberAudioRef.current.muted = false;
          })
          .catch(() => {
            if (saberAudioRef.current) saberAudioRef.current.muted = false;
          });
      }
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });

    const ctx = gsap.context(() => {
      // Zone 1A: Hero -> Scroll-controlled lightsaber ignition & retraction
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
        onUpdate: (self) => setHeroIgnition(Math.min(1, self.progress * 1.35))
      });
      // Zone 1B: About -> Vader fades completely to 0 before #projects spacecraft begin
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top 35%',
        end: 'bottom 78%',
        scrub: 0.5,
        onUpdate: (self) => setVaderVis(1 - self.progress)
      });
      // Zone 3: Skills & Contact -> Golden Logo fades in only after #projects spacecraft finish
      ScrollTrigger.create({
        trigger: '#skills',
        start: 'top 28%',
        endTrigger: '#contact',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => setLogoReveal(self.progress)
      });
    });

    return () => {
      ctx.revert();
      audio.pause();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  useEffect(() => {
    const isIgnited = heroIgnition > 0.12 && vaderVis > 0.2;
    if (isIgnited !== prevIgnitedRef.current) {
      prevIgnitedRef.current = isIgnited;
      const audio = saberAudioRef.current;
      if (audio) {
        if (isIgnited) {
          audio.muted = false;
          audio.currentTime = 0;
          audio.play().catch(() => {
            pendingPlayRef.current = true;
          });
        } else {
          pendingPlayRef.current = false;
          audio.pause();
          audio.currentTime = 0;
        }
      }
    }
  }, [heroIgnition, vaderVis]);

  const curX = EMITTER.x + (TIP.x - EMITTER.x) * heroIgnition;
  const curY = EMITTER.y + (TIP.y - EMITTER.y) * heroIgnition;
  const showBlade = heroIgnition > 0.004 && vaderVis > 0.02;
  const glowOpacity = Math.min(1, heroIgnition * 1.35) * vaderVis;
  const emitterFlareRadius = showBlade ? 14 + heroIgnition * 10 : 0;

  return (
    <div className="bg-black text-stark min-h-screen relative overflow-x-hidden">
      {/* Fixed Header (Clean, No SFX Button or Saber % HUD) */}
      <header className="fixed top-0 inset-x-0 z-50 bg-black/55 backdrop-blur-md border-b border-sith/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white">
            PARTHA<span className="text-sith">.VADER</span>
          </a>
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            <a href="#hero" className="text-xs font-display tracking-[0.18em] uppercase text-silver hover:text-white transition-colors">Hero</a>
            <a href="#about" className="text-xs font-display tracking-[0.18em] uppercase text-silver hover:text-white transition-colors">About</a>
            <a href="#projects" className="text-xs font-display tracking-[0.18em] uppercase text-silver hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="text-xs font-display tracking-[0.18em] uppercase text-silver hover:text-white transition-colors">Skills</a>
            <a href="#contact" className="text-xs font-display tracking-[0.18em] uppercase text-silver hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Layer 2 & 3: Fixed Living Cinematic Backgrounds (Zero Animation Overlap) */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden bg-black" aria-hidden="true">
        <SpacecraftBackground />

        {/* Zone 1: Seamless Transparent Darth Vader Profile + 5-Layer Scroll Lightsaber (Hero + About ONLY) */}
        <div
          className="absolute inset-0 z-12 flex items-center justify-center lg:justify-end lg:pr-24"
          style={{ opacity: vaderVis, transform: `scale(${1 + heroIgnition * 0.05})` }}
        >
          <div className="relative h-[94vh] max-h-[920px] aspect-[564/1000] max-w-[100vw]">
            <img
              src="./images/darth-vader-profile-alpha.png"
              alt=""
              draggable={false}
              className="w-full h-full object-contain pointer-events-none"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: showBlade ? Math.min(0.68, heroIgnition * 0.62) * vaderVis : 0,
                background:
                  'radial-gradient(circle at 60% 48%, rgba(229, 9, 20, 0.34) 0%, rgba(160, 0, 12, 0.14) 36%, rgba(0, 0, 0, 0) 70%)',
                mixBlendMode: 'screen'
              }}
            />
            <svg
              viewBox={`0 0 ${IMG_WIDTH} ${IMG_HEIGHT}`}
              preserveAspectRatio="xMidYMid meet"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <defs>
                <filter id="saber-outer-bloom" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="22" />
                </filter>
                <filter id="saber-mid-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="8" />
                </filter>
                <filter id="saber-core-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="2.2" />
                </filter>
                <radialGradient id="emitter-flare" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="35%" stopColor="#ff4a55" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#e50914" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#e50914" stopOpacity="0" />
                </radialGradient>
              </defs>
              {showBlade && (
                <g style={{ mixBlendMode: 'screen' }}>
                  <line x1={EMITTER.x} y1={EMITTER.y} x2={curX} y2={curY} stroke="#c80010" strokeWidth={34} strokeLinecap="round" opacity={0.55 * glowOpacity} filter="url(#saber-outer-bloom)" />
                  <line x1={EMITTER.x} y1={EMITTER.y} x2={curX} y2={curY} stroke="#ff1122" strokeWidth={22} strokeLinecap="round" opacity={0.85 * glowOpacity} filter="url(#saber-mid-glow)" />
                  <line x1={EMITTER.x} y1={EMITTER.y} x2={curX} y2={curY} stroke="#e50914" strokeWidth={15.2} strokeLinecap="round" opacity={Math.min(1, heroIgnition * 2.4) * vaderVis} />
                  <line x1={EMITTER.x} y1={EMITTER.y} x2={curX} y2={curY} stroke="#ff8a92" strokeWidth={8.6} strokeLinecap="round" opacity={0.92 * glowOpacity} filter="url(#saber-core-glow)" />
                  <line x1={EMITTER.x} y1={EMITTER.y} x2={curX} y2={curY} stroke="#fff7f8" strokeWidth={4.6} strokeLinecap="round" opacity={Math.min(1, heroIgnition * 3.0) * vaderVis} />
                  <circle cx={EMITTER.x} cy={EMITTER.y} r={emitterFlareRadius} fill="url(#emitter-flare)" opacity={Math.min(1, heroIgnition * 2.2) * vaderVis} />
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Zone 3: Seamless Transparent Golden Star Wars Logo (Skills + Contact ONLY) */}
        <div
          className="absolute inset-0 z-12 flex items-center justify-center"
          style={{ opacity: Math.min(1, logoReveal * 4.5) }}
        >
          <img
            src="./images/star-wars-logo-alpha.png"
            alt=""
            className="w-[68vw] max-w-[460px] opacity-40"
            style={{ transform: `scale(${0.86 + logoReveal * 0.24})` }}
          />
        </div>
      </div>

      {/* Layer 4: Readability Gradient Scrim */}
      <div
        className="fixed inset-0 z-20 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.42) 44%, rgba(0,0,0,0.08) 80%)' }}
      />

      {/* Layer 5: Immediate Foreground Portfolio Content */}
      <main className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 space-y-24 pb-24">
        <section id="hero" className="min-h-screen flex items-center pt-24">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-cinematic text-4xl sm:text-6xl font-bold text-white">{OWNER.name}</h1>
            <p className="font-display text-xs sm:text-sm tracking-[0.24em] uppercase text-sith">{OWNER.subtitle}</p>
            <div className="flex flex-wrap gap-2">
              {OWNER.roles.map((r) => (
                <span key={r} className="px-3 py-1 rounded bg-black/65 border border-white/15 text-xs text-silver">{r}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#projects" className="saber-btn px-6 py-3 rounded-full text-xs font-display uppercase text-white">View Projects</a>
              <a href={OWNER.githubUrl} target="_blank" rel="noopener noreferrer" className="saber-btn-outline px-5 py-3 rounded-full text-xs font-display uppercase inline-flex items-center gap-2"><Github className="w-4 h-4 text-sith" />GitHub</a>
              <a href={OWNER.linkedinUrl} target="_blank" rel="noopener noreferrer" className="saber-btn-outline px-5 py-3 rounded-full text-xs font-display uppercase inline-flex items-center gap-2"><Linkedin className="w-4 h-4 text-sith" />LinkedIn</a>
            </div>
          </div>
        </section>

        <section id="about" className="min-h-[90vh] flex items-center">
          <div className="max-w-2xl holo-panel rounded-2xl p-8 space-y-4">
            <h2 className="font-cinematic text-3xl font-bold text-white">About Me</h2>
            <p className="text-sm sm:text-base text-silver leading-relaxed">
              I am {OWNER.name}, focused on software engineering, AI/ML, agentic AI security, and data-driven analytical platforms.
            </p>
          </div>
        </section>

        <section id="projects" className="min-h-[160vh] flex items-center py-24">
          <div className="w-full space-y-8">
            <h2 className="font-cinematic text-4xl font-bold text-white">Verified GitHub Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((proj) => (
                <article key={proj.id} className="holo-panel rounded-2xl p-6 space-y-3">
                  <div className="text-xs font-display uppercase text-sith">{proj.categoryLabel}</div>
                  <h3 className="font-cinematic text-2xl font-bold text-white">{proj.title}</h3>
                  <p className="text-sm text-silver">{proj.summary}</p>
                  <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-sith hover:underline inline-flex items-center gap-1.5"><Github className="w-4 h-4" />GitHub</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="py-24 space-y-8">
          <h2 className="font-cinematic text-4xl font-bold text-white">Technical Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SKILL_CATEGORIES.flatMap((c) => c.skills).map((sk) => (
              <div key={sk.name} className="holo-panel rounded-xl p-4">
                <div className="font-display text-sm font-bold text-white">{sk.name}</div>
                <div className="text-xs text-silver mt-1">{sk.description}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-20 space-y-6">
          <h2 className="font-cinematic text-3xl sm:text-4xl font-bold text-white">Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href={`mailto:${OWNER.email}`}
              className="holo-panel rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-sith transition-colors"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith mb-1">Email</div>
                <div className="text-sm font-semibold text-white truncate">{OWNER.email}</div>
              </div>
              <Mail className="w-5 h-5 text-sith shrink-0" />
            </a>
            <a
              href={OWNER.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="holo-panel rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-sith transition-colors"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith mb-1">LinkedIn</div>
                <div className="text-sm font-semibold text-white truncate">{OWNER.name}</div>
              </div>
              <Linkedin className="w-5 h-5 text-sith shrink-0" />
            </a>
            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="holo-panel rounded-2xl p-6 flex items-center justify-between gap-4 hover:border-sith transition-colors"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-display tracking-[0.22em] uppercase text-sith mb-1">GitHub</div>
                <div className="text-sm font-semibold text-white truncate">github.com/parthasarathi074</div>
              </div>
              <Github className="w-5 h-5 text-sith shrink-0" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
