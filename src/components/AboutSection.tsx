import { OWNER } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="min-h-[90vh] flex items-center py-16">
      <div className="w-full max-w-2xl holo-panel rounded-2xl p-6 sm:p-9 space-y-5">
        <header className="space-y-2.5">
          <p className="text-[11px] font-display tracking-[0.25em] uppercase text-sith">
            ABOUT ME // HOLOGRAPHIC DOSSIER
          </p>
          <h2 className="font-cinematic text-2xl sm:text-4xl font-bold uppercase tracking-wide text-white leading-tight">
            Precision Engineering &amp; Applied AI
          </h2>
          <div className="saber-line w-36 pt-0.5" aria-hidden="true" />
        </header>

        <div className="space-y-4 text-sm sm:text-[15px] text-silver leading-relaxed">
          <p>
            I am <strong className="font-semibold text-white">{OWNER.name}</strong>, an aspiring
            software engineer and AI developer with hands-on experience in Python development,
            backend engineering, machine learning workflows, intelligent agents, and data analytics.
          </p>

          <p>
            My interests focus on building practical software systems that solve meaningful
            problems. I enjoy working across the development lifecycle, from understanding
            requirements and preparing datasets to designing application logic, integrating APIs,
            evaluating results, and improving system reliability.
          </p>

          <p>
            Through projects such as{' '}
            <strong className="font-semibold text-white">SentinelAgent</strong>,{' '}
            <strong className="font-semibold text-white">AquaPredict</strong>, and{' '}
            <strong className="font-semibold text-white">Stock Insight Engine</strong>, I have
            explored different areas of applied engineering, including multi-agent runtime security,
            predictive analytics, and financial data visualization. These projects have helped me
            strengthen my understanding of software architecture, data processing, automated
            workflows, and intelligent systems.
          </p>

          <p>
            My technical toolkit includes{' '}
            <span className="text-stark">Python</span>, <span className="text-stark">Java</span>,{' '}
            <span className="text-stark">FastAPI</span>, <span className="text-stark">Docker</span>,{' '}
            <span className="text-stark">SQL</span>,{' '}
            <span className="text-stark">Scikit-learn</span>,{' '}
            <span className="text-stark">Pandas</span>, and AI agent technologies such as{' '}
            <span className="text-stark">LangChain</span>,{' '}
            <span className="text-stark">LangGraph</span>, <span className="text-stark">RAG</span>,
            and <span className="text-stark">tool calling</span>.
          </p>

          <p>
            I am particularly interested in opportunities involving software engineering, AI/ML
            engineering, Python development, and agentic AI systems. My goal is to continue
            learning, contribute to technically challenging projects, and build software that is
            reliable, maintainable, and useful.
          </p>
        </div>

        <blockquote className="pt-3 border-t border-sith/25 text-xs sm:text-sm italic text-stark/90 leading-relaxed">
          &ldquo;From intelligent agents to data-driven applications, I enjoy transforming complex
          ideas into working software.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
