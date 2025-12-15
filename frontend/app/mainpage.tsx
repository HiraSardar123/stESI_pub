import Link from "next/link";
import { useState } from "react";

export default function MainPage() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col items-center px-0 py-0">
      {/* Title Bar */}
      <nav className="w-full bg-[#181c1f] border-b border-gray-800 shadow flex items-center px-6 py-3 z-20 sticky top-0">
        <div className="flex-1 flex items-center">
          <span className="text-2xl font-bold tracking-tight text-[var(--chart-4)]">VESL</span>
        </div>
        <div className="flex items-center gap-6">
          {/* EEG Source Localization Dropdown */}
          <div className="relative">
            <button
              type="button"
              className="font-semibold px-4 py-2 rounded hover:bg-gray-800 transition flex items-center gap-2"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
            >
              EEG Source Localization
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            {dropdownOpen && (
              <div className="absolute left-0 mt-2 w-56 bg-[#23272b] border border-gray-700 rounded shadow-lg z-30 animate-fade-in">
                <Link
                  href="/eeg-source-localization"
                  className="block px-4 py-2 hover:bg-[var(--chart-4)] hover:text-black transition rounded-t"
                  onClick={() => setDropdownOpen(false)}
                  tabIndex={0}
                  prefetch={false}
                  passHref
                >
                  EEG Source Localization
                </Link>
                <button
                  className="block w-full text-left px-4 py-2 hover:bg-[var(--chart-4)] hover:text-black transition"
                  style={{ background: "none", border: "none" }}
                  tabIndex={0}
                  onClick={() => setDropdownOpen(false)}
                >
                  Optimized Localization
                </button>
              </div>
            )}
          </div>
          <Link href="#" className="font-semibold px-4 py-2 rounded hover:bg-gray-800 transition">EEG Sliding Window</Link>
          <Link href="#" className="font-semibold px-4 py-2 rounded hover:bg-gray-800 transition">Disease Detection</Link>
          <Link href="#" className="font-semibold px-4 py-2 rounded hover:bg-gray-800 transition">Biomarkers Detected</Link>
        </div>
      </nav>
      {/* Interactive 3D Canvas Placeholder */}
      <div className="w-full max-w-4xl flex flex-col items-center gap-8 mb-12 mt-32">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center animate-fade-in">Inverse EEG Based 3D Brain Source Localization</h1>
        <p className="text-lg md:text-xl mb-6 text-gray-300 text-center animate-fade-in delay-100">
          Affordable, real-time 3D brain activity reconstruction with explainable biomarker visualization for early, accessible, and trustworthy neurological diagnosis.
        </p>
        <Link
          href="/eeg-source-localization"
          className="inline-block font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 animate-fade-in delay-200"
          style={{
            background: 'var(--chart-4)',
            color: 'var(--background)',
            border: '2px solid var(--chart-4)',
          }}
          onMouseOver={e => {
            e.currentTarget.style.background = 'var(--chart-2)';
            e.currentTarget.style.color = 'var(--background)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.background = 'var(--chart-4)';
            e.currentTarget.style.color = 'var(--background)';
          }}
        >
          EEG Source Localization
        </Link>
      </div>

      {/* Main Content Sections */}
      <div className="w-full max-w-4xl space-y-10 animate-fade-in delay-400">
        <section className="my-12 w-full flex flex-col items-center gap-8">
  <h2 className="text-3xl font-bold text-[var(--chart-4)] mb-6 animate-fade-in">Key Points 💡</h2>
  
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {[
          {
            emoji: "🧠",
            title: "Neurological Disorders",
            content: "Alzheimer’s, Parkinson’s, and epilepsy affect nearly one in three people worldwide.",
          },
          {
            emoji: "⚠️",
            title: "Limitations of Diagnostics",
            content: "MRI and PET are costly and often detect disease too late.",
          },
          {
            emoji: "💡",
            title: "Our Solution",
            content: "A physics-informed neural inverse solver for EEG enables affordable, real-time 3D brain activity reconstruction.",
          },
          {
            emoji: "🔍",
            title: "Explainable Visualization",
            content: "We incorporate explainable biomarker overlays, making early diagnosis accessible.",
          },
          {
            emoji: "🌍",
            title: "Accessibility & Equity",
            content: "Advanced imaging excludes low-income regions; our EEG + AR/VR system makes early diagnosis accessible globally.",
          },
          {
            emoji: "🛠️",
            title: "Interpretability & Reliability",
            content: "We unify disorders with explainable overlays for trustworthy results.",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            className="group cursor-pointer bg-[#181c1f] border border-gray-700 rounded-xl shadow-lg p-6 h-44 flex flex-col justify-center items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="text-4xl mb-2">{card.emoji}</div>
            <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
            <p className="text-gray-300">{card.content}</p>
          </div>
        ))}
      </div>
</section>

        {/* Interactive Who Needs It Section */}
        <section className="my-12 w-full flex flex-col items-center gap-8">
          <h2 className="text-3xl font-bold text-[var(--chart-4)] mb-6 animate-fade-in">Who Needs It?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
            {[
              { icon: "🧑‍⚕️", label: "Neurologists & Clinicians" },
              { icon: "🏥", label: "Hospitals & Rehab Centers" },
              { icon: "🔬", label: "Researchers, Patients & Families" },
              { icon: "🌏", label: "Low & Middle-income Countries" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group cursor-pointer bg-[#181c1f] border border-gray-700 rounded-xl shadow-lg p-6 h-36 flex flex-col justify-center items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="text-lg font-semibold text-gray-200 group-hover:text-[var(--chart-4)] transition-colors duration-200">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive SDGs Section */}
        <section className="my-12 w-full flex flex-col items-center gap-8">
          <h2 className="text-3xl font-bold text-[var(--chart-4)] mb-6 animate-fade-in">UN Sustainable Development Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
            {[
              { icon: "❤️", label: "SDG 3: Good Health and Well-Being" },
              { icon: "🏗️", label: "SDG 9: Industry, Innovation, and Infrastructure" },
              { icon: "🤝", label: "SDG 10: Reduced Inequalities" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group cursor-pointer bg-[#181c1f] border border-gray-700 rounded-xl shadow-lg p-6 h-36 flex flex-col justify-center items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="text-lg font-semibold text-gray-200 group-hover:text-[var(--chart-4)] transition-colors duration-200">{item.label}</div>
              </div>
            ))}
          </div>
        </section>
        
      </div>

      {/* Full-width Footer Section */}
      <footer className="w-full bg-[#181c1f] border-t border-gray-800 mt-16 py-8 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center px-4">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <span className="block text-lg font-semibold text-[var(--chart-4)]">Group Members</span>
            <span className="block text-gray-300 mt-1">Hira Sardar &nbsp;|&nbsp; Muhammad Zikrullah Rehman &nbsp;|&nbsp; Shahliza Ahmad</span>
          </div>
          <div className="text-gray-500 text-sm text-center md:text-right mt-4 md:mt-0">
            &copy; {new Date().getFullYear()} VESL Project. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
