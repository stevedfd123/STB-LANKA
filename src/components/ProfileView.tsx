import { motion } from "motion/react";
import { ShieldCheck, Eye, Cpu, Mail, Phone, ExternalLink, Award, Users } from "lucide-react";
import { BOARD_MEMBERS, CLIENT_STATEMENTS } from "../data";

interface ProfileViewProps {
  onNavigateToTab: (tab: string) => void;
}

export default function ProfileView({ onNavigateToTab }: ProfileViewProps) {
  // Simple functional component for cards
  const coreValues = [
    {
      title: "VISION",
      icon: <Eye className="w-6 h-6 text-cyan-400" />,
      text: "Our Vision is to be professional service provider which offers competitive and satisfactory services and our core competence is in inspection, verification, testing and certification with constant improvements in systemization to be world class.",
      bgColor: "from-cyan-500/10 to-transparent",
      accentBorder: "border-cyan-500/20"
    },
    {
      title: "INTEGRITY",
      icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
      text: "Genuine, fair, honest and absolute trust worthy behaviour without compromising any of our professional and moral ethical core value which is integrity which is the fabric and culture of our organization and the foremost consideration in all activities. The USP of STB is integrity which is the basic and the End Product.",
      bgColor: "from-blue-500/10 to-transparent",
      accentBorder: "border-blue-500/20"
    },
    {
      title: "TECHNOLOGY",
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      text: "Advanced state of the art technology is the standardization for development of our organizations. It’s our constant effort to seek the zenith of innovation, continuous improvement, strategizing and customizing.",
      bgColor: "from-indigo-500/10 to-transparent",
      accentBorder: "border-indigo-500/20"
    }
  ];

  return (
    <div id="profile-onepage" className="space-y-16">
      
      {/* Intro Background Block */}
      <section className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md p-8 md:p-12">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#020617]/40 to-white/5 opacity-40 z-0" />
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider text-cyan-450">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            Reliable Independence
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
            Corporate Profile & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 font-sans">
              Expert Superintendence
            </span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl font-light">
            The practice of the professionalized team which attends to deliver your customized Independent Surveys, superintendence and lab analysis reports. Our team is steadily on course with the policy of independent, ethical and professional global compatibility.
          </p>
          <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Sri Lanka Port Authority Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span>ISO/IEC 17025 Conformity</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span>Available 24 x 7 x 365</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Integrity, Technology Core Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {coreValues.map((value, idx) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className={`flex flex-col gap-5 p-6 md:p-8 rounded-2xl bg-gradient-to-b ${value.bgColor} border ${value.accentBorder} relative overflow-hidden group backdrop-blur-sm`}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-xl scale-125 transition-transform duration-505 group-hover:scale-150" />
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl w-fit">
              {value.icon}
            </div>
            <h3 className="text-xl font-black tracking-tight text-white">{value.title}</h3>
            <p className="text-sm md:text-base leading-relaxed text-slate-300 flex-grow font-light">
              {value.text}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Global Competence Team & Founder Statement */}
      <section className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs">
            <Users className="w-4 h-4 text-cyan-400" />
            STB Founder Heritage
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Vast Global Expertise & Proven Track Record
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light">
            The Board of Directors have a vast experience and expertise, and the Founder Director has over 30 years’ experience with globally renowned inspection companies in Sri Lanka and Maldives.
          </p>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed font-light">
            The team of STB is committed to the core values of Integrity, professionalism and adherence to ethics in everything we do. We are available 24x7x365 delivering absolute Quality Control. Together, they are ready to meet the challenges of today and tomorrow.
          </p>
        </div>
        <div className="lg:col-span-1 border-r border-white/10 hidden lg:block h-32" />
        <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/10 pb-2">STB Core Statistics</h4>
          <div className="space-y-4">
            <div>
              <div className="text-3xl font-black text-cyan-400">30+ Years</div>
              <div className="text-xs text-slate-400 font-medium">Head Industry Experience</div>
            </div>
            <div>
              <div className="text-3xl font-black text-teal-400">600+ MNCs</div>
              <div className="text-xs text-slate-400 font-medium">Global & Local Cargo Clients Serviced</div>
            </div>
            <div>
              <div className="text-3xl font-black text-blue-400">24/7/365</div>
              <div className="text-xs text-slate-400 font-medium">Total Spot Mobilization Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* Board Of Directors Section */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">Board of Directors</h2>
          <p className="text-sm text-slate-400 font-light">Meet the industry-eminent leadership driving STB Lanka to global compatibility standards.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BOARD_MEMBERS.map((dir, idx) => (
            <div
              key={dir.name}
              className="bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 relative backdrop-blur-sm"
            >
              <div className="absolute top-4 right-4 text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors">
                {dir.role}
              </div>

              <div className="space-y-4 flex-grow">
                {/* Simulated Silhouette Portrait to avoid external URL reliance */}
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 font-black text-lg group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-cyan-400 transition-all duration-300">
                  {dir.name.split(" ").slice(-1)[0][0] || "D"}
                </div>

                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-bold text-white tracking-tight">{dir.name}</h3>
                  {dir.qualifications && (
                    <p className="text-[11px] text-cyan-400 font-bold uppercase tracking-wider">{dir.qualifications}</p>
                  )}
                  <p className="text-xs text-slate-400 font-semibold">{dir.role}</p>
                </div>

                <p className="text-xs leading-relaxed text-slate-300 border-t border-white/10 pt-3 font-light">
                  {dir.bio}
                </p>
              </div>

              {/* Direct Actions bar */}
              <div className="border-t border-white/10 pt-4 mt-5 space-y-2.5">
                <a
                  href={`tel:${dir.phone}`}
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{dir.phone}</span>
                </a>
                <a
                  href={`mailto:${dir.email}`}
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{dir.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* European Client Statement Credentials */}
      <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden backdrop-blur-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.06),transparent)] pointer-events-none" />
        <div className="relative z-10 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-cyan-400" /> Achievements & Testimonials
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">Authentic European Client Statements</h2>
            <p className="text-xs md:text-sm text-slate-400 font-light">Reputable international underwriters and insurance entities endorse STB's transparency.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {CLIENT_STATEMENTS.map((stmt, idx) => (
              <div 
                key={idx}
                className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col justify-between space-y-4"
              >
                <p className="text-slate-300 italic text-sm md:text-base leading-relaxed font-light">
                  "{stmt.statement}"
                </p>
                {stmt.source && (
                  <div className="text-xs font-bold text-cyan-455 tracking-wider uppercase">
                    &mdash; {stmt.source}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-6 text-center text-xs text-slate-500 font-mono">
            "Integrity is the Fiber and Culture which is the basic, standard and final commodity."
          </div>
        </div>
      </section>

    </div>
  );
}
