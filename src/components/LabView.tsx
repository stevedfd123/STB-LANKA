import { motion } from "motion/react";
import { FlaskConical, CircleAlert, Beaker, CheckSquare, Award, Waves } from "lucide-react";

export default function LabView() {
  const labImage = "/src/assets/images/laboratory_chemist_1779685358249.png";

  const analyticalSectors = [
    { title: "Petroleum & Lubricants", items: ["Crude oil fraction assessments", "HSD, Gas Oil, Jet Fuel spec audits", "Base Oil & Lube oil analysis"] },
    { title: "Water & Effluent Fluids", items: ["Industrial Waste water assay", "Drinking water potability assays", "Physical/Chemical parameter indexes"] },
    { title: "Agricultural & Food stuffs", items: ["Pure Tea sorting & blend assays", "Soil nutritional values and fertilizing audits", "Spices, condiments, grains, & perishables"] }
  ];

  return (
    <div id="analytical-laboratory" className="space-y-12">
      
      {/* Dynamic Intro showing high-quality generated illustration */}
      <section className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Graphics pane */}
          <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-[380px] bg-slate-900 border-r border-white/10">
            <img
              src={labImage}
              alt="STB Analytical Testing Laboratory"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 z-10 bg-slate-950/75 border border-white/10 p-3 rounded-xl flex items-center gap-2 text-xs text-white backdrop-blur-md">
              <Award className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <p className="font-bold font-sans">ISO/IEC 17025:2017</p>
                <p className="text-[10px] text-slate-400 font-light">Total Quality Accreditation</p>
              </div>
            </div>
          </div>

          {/* Copywrite contents */}
          <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-center space-y-5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 font-mono">Chemical, Physical & Microbiological</span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
              State of the Art Analytical Laboratory
            </h1>
            <p className="text-sm md:text-base leading-relaxed text-slate-300 font-light">
              We conduct comprehensive Physical, Chemical, and Microbiological testing as applied to water, waste water, tea and beverages, fertilizer, soil, food products, agricultural stock, spices, and petroleum oils.
            </p>
            <p className="text-xs text-slate-400 font-light font-mono">
              Our test reports are issued in high-fidelity compliance with both Sri Lankan national standards and international maritime protocols to exceed buyer/seller trade requirements.
            </p>
          </div>

        </div>
      </section>

      {/* Lab Staff & Experience Block */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Quality Policy Segment */}
        <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col justify-between space-y-6 backdrop-blur-md">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
              <CheckSquare className="w-4 h-4 text-cyan-400" />
              QUALITY POLICY STATEMENT
            </div>
            <p className="text-slate-300 text-sm md:text-base italic leading-relaxed font-light">
              "We sustain the quality of our services by adopting team and continual improvement concepts in compliance with ISO/IEC 17025:2017 and also all applicable statutory, regulatory and contractual requirements."
            </p>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-xs text-slate-400 leading-relaxed font-light font-sans">
            Adopted to demonstrate its commitment and ability to ensure the quality and reliability of test activities undertaken in meeting the relevant standards as well as regulatory and customer requirements.
          </div>
        </div>

        {/* Highly Experienced Scientists Segment */}
        <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl space-y-5 backdrop-blur-md">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-cyan-400" />
            Venerable Laboratory Operators
          </h3>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
            The laboratory technicians are highly trained, qualified, and certified with **over 20 years of experience**. They have a deep-rooted background in conducting specialized chemical assays for global trading agents.
          </p>
          <div className="space-y-3.5 pt-2">
            <div className="flex items-start gap-2.5 text-xs text-slate-300 font-light">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0 animate-pulse" />
              <p>Adherence to laid-down Global Testing standards with worldwide acceptance.</p>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-300 font-light font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0 animate-pulse" />
              <p>Provides critical neutral metrics determining shipping disputes and custom certifications.</p>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-300 font-light">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
              <p>Specialized apparatus calibrated against major national standard references continuously.</p>
            </div>
          </div>
        </div>

      </section>

      {/* Analytical Sectors Grid */}
      <section className="space-y-6">
        <h3 className="text-lg font-bold text-white tracking-tight border-b border-white/10 pb-2">Primary Testing Assays</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {analyticalSectors.map((sector) => (
            <div key={sector.title} className="bg-white/5 border border-white/10 p-5 rounded-xl space-y-3 backdrop-blur-sm">
              <h4 className="font-bold text-cyan-400 text-sm tracking-tight">{sector.title}</h4>
              <ul className="space-y-2">
                {sector.items.map((item, id) => (
                  <li key={id} className="text-xs text-slate-400 flex items-center gap-2 font-light">
                    <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
