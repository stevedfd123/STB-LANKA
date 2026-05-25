import { motion } from "motion/react";
import { ShieldCheck, Anchor, Scale, Landmark, Shield, FileHeart } from "lucide-react";
import { INSURANCE_MEMBERSHIPS } from "../data";

export default function InsuranceView() {
  const statistics = [
    { label: "Director's P&I Leadership", value: "35 Yrs" },
    { label: "Surveyors Industry Tenure", value: "25+ Yrs" },
    { label: "Top Marine Clubs Serviced", value: "Gard / Skuld" },
    { label: "Primary Certification", value: "Ceylon Chamber" }
  ];

  return (
    <div id="insurance-claims-hub" className="space-y-12">
      
      {/* Banner / Strategic Statement */}
      <section className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl relative overflow-hidden backdrop-blur-md shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/[0.03] rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-xs font-bold text-cyan-400 capitalize tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              Niche Underwriting & Risk Audits
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
              Insurance, P&I Surveys & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-450 to-blue-400 font-sans">
                Loss Claim Assessments
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl font-light">
              We are Premier Surveyors specializing in Insurance Surveys, Claim Assessment, Loss Assessors and Average Adjusters with expertise in P & I Surveys, and complete exposure to claims settlement in Sri Lanka.
            </p>
          </div>
          <div className="lg:col-span-4 bg-white/5 border border-white/10 p-6 rounded-2xl grid grid-cols-2 gap-4 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.05)]">
            {statistics.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="text-lg md:text-xl font-black text-cyan-400 tracking-tight">{stat.value}</div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider leading-none">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise & Accreditations Column */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left segment: background copy */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl space-y-5 backdrop-blur-md">
            <h3 className="text-lg font-black text-white flex items-center gap-2 tracking-tight">
              <Anchor className="w-5 h-5 text-cyan-400" />
              P&I Club & Underwriters Trust
            </h3>
            <p className="text-sm leading-relaxed text-slate-300 font-light">
              Our Director was in a Senior Management position of P & I Services (Pvt) Ltd. for **35 years**, having handled complex maritime casualty, damage, and technical auditing operations for top global P&I clubs.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {["West of England", "Oceanus Mutual", "Newcastle Upon Tyne", "Skuld", "Gard", "Steamship Mutual"].map((club) => (
                <span key={club} className="px-2.5 py-1 bg-white/5 border border-white/5 text-slate-350 text-[10px] font-bold uppercase tracking-wider rounded-md font-mono">
                  {club}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl space-y-4 backdrop-blur-md">
            <h3 className="text-lg font-black text-white flex items-center gap-2 tracking-tight">
              <Scale className="w-5 h-5 text-cyan-400" />
              Certified Expert Adjusters
            </h3>
            <p className="text-sm leading-relaxed text-slate-300 font-light">
              Our Surveyors are **certified by the Ceylon Chamber of Commerce** and possess over **25 years of experience** in the Insurance operations, having worked for prominent institutions including James Finlays, Acme Insurance, Ceylinco Insurance, and Janashakthi.
            </p>
            <p className="text-xs text-slate-400 font-light">
              With our expertise, exposure and industry experience as accredited surveyors, average and loss adjusters, cargo controllers and fire assessors, we are uniquely positioned to protect your interests.
            </p>
          </div>
        </div>

        {/* Right segment: Advisory roles listed in prompt */}
        <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 space-y-6 backdrop-blur-md">
          <div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-1">CREDENTIALS MATRIX</span>
            <h3 className="text-lg font-black text-white tracking-tight">Industry Positions & Boards Held</h3>
            <p className="text-xs text-slate-400 mt-1 font-light font-sans">Our Board of Directors hold prestigious professional advisory roles in national and international commerce committees:</p>
          </div>

          <div className="space-y-4">
            {INSURANCE_MEMBERSHIPS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.35 }}
                className="flex items-start gap-3 p-3.5 bg-white/5 border border-white/10 rounded-xl"
              >
                <div className="p-1.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-lg shrink-0 mt-0.5">
                  <Landmark className="w-4 h-4" />
                </div>
                <p className="text-xs md:text-sm text-slate-300 font-light leading-relaxed">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl text-xs text-slate-400 leading-relaxed italic text-center font-light">
            "Serving clients, Insurance Companies, Insurance Brokers, and Claim Settling Agents has earned us a trustworthy name in this highly niche area."
          </div>
        </div>

      </section>

    </div>
  );
}
