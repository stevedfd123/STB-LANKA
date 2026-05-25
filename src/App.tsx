import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building, 
  MapPin, 
  Clock, 
  Compass, 
  ShieldCheck, 
  FlaskConical, 
  Ship, 
  Workflow, 
  HelpCircle,
  PhoneCall, 
  FileCheck,
  ChevronRight,
  Sparkles,
  Award,
  Waves,
  CornerRightDown
} from "lucide-react";

// Imports from local modules
import { SERVICES_LIST, CLIENT_STATEMENTS, BOARD_MEMBERS } from "./data";
import SlidingButton from "./components/SlidingButton";
import ProfileView from "./components/ProfileView";
import ServicesView from "./components/ServicesView";
import ActivitiesGrid from "./components/ActivitiesGrid";
import InsuranceView from "./components/InsuranceView";
import LabView from "./components/LabView";
import ContactView from "./components/ContactView";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | null>(null);
  const [preSelectedServiceTitle, setPreSelectedServiceTitle] = useState<string>("");
  const [currentStatementIdx, setCurrentStatementIdx] = useState(0);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [slTime, setSlTime] = useState<string>("");

  const heroImage = "/src/assets/images/hero_container_ship_1779685338048.png";

  // Cycle client testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStatementIdx((prev) => (prev + 1) % CLIENT_STATEMENTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Live clocks for maritime reference (Local & UTC)
  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      // UTC Clock
      setCurrentTime(now.toUTCString().replace("GMT", "UTC"));
      
      // Sri Lanka local time (UTC+5:30)
      const slDate = new Date(now.getTime() + (5.5 * 60 * 60 * 1000));
      setSlTime(slDate.toUTCString().replace("GMT", "SL (UTC+5:30)"));
    };
    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle direct navigation to service item from other views
  const handleNavigateToService = (serviceId: string) => {
    setPreSelectedServiceId(serviceId);
    setActiveTab("services");
  };

  const handleNavigateToRequest = (serviceTitle: string) => {
    setPreSelectedServiceTitle(serviceTitle);
    setActiveTab("contact");
  };

  // Quick action navigation items
  const menuItems = [
    { id: "home", label: "Overview", icon: Ship },
    { id: "profile", label: "Profile", icon: Building },
    { id: "services", label: "Cargo Services", icon: Compass },
    { id: "activities", label: "Activities Grid", icon: Workflow },
    { id: "insurance", label: "Insurance & P&I", icon: FileCheck },
    { id: "lab", label: "Analytical Lab", icon: FlaskConical },
    { id: "contact", label: "Contact Helpline", icon: PhoneCall },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans selection:bg-cyan-400 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/15 blur-[100px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-indigo-500/8 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* TOP HEADER CLOCK & STATUS BAR */}
      <div className="relative z-10 w-full border-b border-white/10 bg-white/5 backdrop-blur-md px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] font-mono font-medium text-slate-400 tracking-wide">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-cyan-450">
              <span className="w-2 h-2 rounded-full bg-cyan-450 animate-ping" />
              <span className="font-semibold text-cyan-400">STB GLOBAL ON-STANDBY: ACTIVE OK</span>
            </span>
            <span className="text-white/20 hidden md:inline">|</span>
            <span className="text-slate-300 hidden md:inline">24x7x365 Inspections, Verifications, Adjusting & Chemical Assays</span>
          </div>

          <div className="flex items-center gap-4 text-slate-350">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-450" />
              <span>{currentTime || "Loading UTC..."}</span>
            </div>
            <span className="text-white/10">|</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-indigo-455" />
              <span>{slTime || "Loading time..."}</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-[#020617]/40 border-b border-white/5 backdrop-blur-xl px-4 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
          
          {/* LOGO AREA */}
          <div 
            onClick={() => { setActiveTab("home"); setPreSelectedServiceId(null); }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-all">
              <span className="text-xl font-black text-cyan-400">STB</span>
            </div>
            <div>
              <div className="font-extrabold text-sm md:text-base text-white tracking-wider font-display flex items-center gap-1.5 leading-none">
                STB LANKA
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest border border-cyan-400/20 px-1.5 py-0.5 rounded bg-cyan-400/5">
                  HQ
                </span>
              </div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-cyan-400 font-bold leading-none mt-1">
                INSPECTION & LABORATORY SERVICES
              </p>
            </div>
          </div>

          {/* SYSTEM SLIDING NAVIGATION TABS (morph effect) */}
          <nav className="flex flex-wrap items-center justify-center gap-1 bg-white/5 backdrop-blur-xl border border-white/10 p-1.5 rounded-full relative">
            {menuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== "services") {
                      setPreSelectedServiceId(null);
                    }
                  }}
                  className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-300 cursor-pointer z-10 ${
                    isActive ? "text-slate-900" : "text-white/70 hover:text-white"
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? "text-slate-900" : "text-white/60"}`} />
                  <span>{item.label}</span>

                  {/* Backdrop morphing slide */}
                  {isActive && (
                    <motion.div
                      layoutId="navigationBackdrop"
                      className="absolute inset-0 bg-cyan-500 rounded-full -z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

        </div>
      </header>

      {/* SUB-VIEW RENDERING CORE WITH TRANSITIONS */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8 relative">
        <AnimatePresence mode="wait">
          
          {/* HOME PANEL (OVERVIEW) */}
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-16"
            >
              {/* HERO BANNER SECTION */}
              <section className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-md min-h-[420px] flex items-center p-6 md:p-12 lg:p-16">
                {/* Background image configured */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={heroImage}
                    alt="Marine Vessel Cargo Inspection"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t via-[#020617]/90 from-[#020617] to-transparent" />
                </div>

                <div className="relative z-10 max-w-4xl space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Uncompromising Integrity, Professional Excellence
                  </div>

                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none font-display">
                    STB LANKA PORTAL: <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-350 to-blue-400 font-sans">
                      Independent Custom Surveys
                    </span>
                  </h1>

                  <p className="text-slate-300 text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl font-medium">
                    The practice of the professionalized team which attends to deliver your customized Independent Surveys, superintendence and ISO/IEC 17025 accredited laboratory analysis reports.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 items-center">
                    <SlidingButton
                      onClick={() => setActiveTab("contact")}
                      variant="accent"
                      icon="PhoneCall"
                    >
                      Connect 24x7 Ops Dispatch
                    </SlidingButton>
                    <SlidingButton
                      onClick={() => setActiveTab("services")}
                      variant="secondary"
                      icon="Compass"
                    >
                      Browse Capabilities
                    </SlidingButton>
                  </div>
                </div>
              </section>

              {/* QUICK DIRECTORY OF REGENTS */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all p-6 rounded-2xl space-y-3.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-450">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight leading-tight">Explore 25 Capabilities</h3>
                    <p className="text-xs text-slate-400">Read detailed summaries of our inspections on Crude Oil, Bunkering, Grains, apparel, and reefers.</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("services")} 
                    className="text-xs font-bold text-cyan-400 hover:text-white uppercase flex items-center gap-1 pt-1 transition-colors cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all p-6 rounded-2xl space-y-3.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-cyan-400">
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight leading-tight">Chemical & Micro Laboratory</h3>
                    <p className="text-xs text-slate-400">Equipped for testing water, tea and beverages, petroleum contaminants conforming to ISO 17025:2017.</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("lab")} 
                    className="text-xs font-bold text-cyan-400 hover:text-white uppercase flex items-center gap-1 pt-1 transition-colors cursor-pointer"
                  >
                    <span>Explore Quality Policy</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all p-6 rounded-2xl space-y-3.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-cyan-400">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight leading-tight">Accredited Claim Adjusting</h3>
                    <p className="text-xs text-slate-400">Extensive experience handling technical P&I claims, Hull/Machinery underwriting, and average adjusting.</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("insurance")} 
                    className="text-xs font-bold text-cyan-400 hover:text-white uppercase flex items-center gap-1 pt-1 transition-colors cursor-pointer"
                  >
                    <span>Inspect Accreditations</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </section>

              {/* CLIENT TESTIMONIAL TICKER STRIP */}
              <section className="bg-white/5 border border-white/15 rounded-3xl p-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/[0.02] rounded-bl-full pointer-events-none" />
                <div className="max-w-md">
                  <span className="text-[9px] font-black uppercase tracking-widest text-cyan-400">CLIENT PERFORMANCE CERTIFICATION</span>
                  <p className="text-sm text-slate-300 font-bold tracking-tight">Statements on STB Lanka's level of professionalism from premium global clients.</p>
                </div>
                <div className="flex-grow flex items-center justify-center bg-white/5 p-4 border border-white/10 rounded-xl relative min-h-[90px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStatementIdx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="text-center"
                    >
                      <p className="text-xs md:text-sm text-slate-200 italic font-medium leading-relaxed">
                        "{CLIENT_STATEMENTS[currentStatementIdx].statement}"
                      </p>
                      <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider mt-1.5">
                        &mdash; {CLIENT_STATEMENTS[currentStatementIdx].source || "Overseas Trading Interest"}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </section>

              {/* CORPORATE STORY BRIEF */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-8 border-b border-white/10">
                <div className="space-y-5">
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">FOUNDING BACKGROUND</span>
                  <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                    Vast Industry Legacy in Sri Lanka & Maldives
                  </h2>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                    The founder director has over **30 years of experience** with globally renowned inspection organizations in Sri Lanka. Under his pathfinder direction, STB’s highly seasoned inspectors handle customized services 24/7.
                  </p>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                    "STB Lanka is steadfastly on course with the policy of independent, ethical, and global-compatibility quality Inspections." Our absolute USP is **Integrity**—the basic commodity, fiber, and culture of our Organization.
                  </p>
                  <div className="pt-2 flex gap-4">
                    <SlidingButton
                      onClick={() => setActiveTab("profile")}
                      variant="secondary"
                      icon="Building"
                    >
                      Read full profile
                    </SlidingButton>
                  </div>
                </div>

                <div className="space-y-4 bg-white/5 border border-white/10 rounded-2xl p-6">
                  <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/10 pb-2">STB Core Directors</h4>
                  <div className="space-y-4">
                    {BOARD_MEMBERS.slice(0, 2).map((dir) => (
                      <div key={dir.name} className="flex gap-4 items-start p-3 bg-white/5 border border-white/10 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-cyan-450 font-black text-xs shrink-0 mt-0.5">
                          {dir.name.split(" ").slice(-1)[0][0]}
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold text-white text-xs">{dir.name}</p>
                          <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">{dir.role}</p>
                          <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">{dir.bio}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* PROFILE VIEW PANEL */}
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileView onNavigateToTab={setActiveTab} />
            </motion.div>
          )}

          {/* SERVICES DETAILED VIEW PANEL */}
          {activeTab === "services" && (
            <motion.div
              key="services"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ServicesView 
                initialServiceId={preSelectedServiceId} 
                onNavigateToRequest={handleNavigateToRequest}
              />
            </motion.div>
          )}

          {/* AREAS OF ACTIVITIES GRID DIRECTORY */}
          {activeTab === "activities" && (
            <motion.div
              key="activities"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ActivitiesGrid onNavigateToService={handleNavigateToService} />
            </motion.div>
          )}

          {/* INSURANCE SECTION */}
          {activeTab === "insurance" && (
            <motion.div
              key="insurance"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <InsuranceView />
            </motion.div>
          )}

          {/* ANALYTICAL LABORATORY DETAILS */}
          {activeTab === "lab" && (
            <motion.div
              key="lab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <LabView />
            </motion.div>
          )}

          {/* CONTACTS AND MOBILIZATION SIMULATOR */}
          {activeTab === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <ContactView preSelectedServiceTitle={preSelectedServiceTitle} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-white/5 border-t border-white/10 backdrop-blur-md py-12 px-4 text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-cyan-400 font-black text-xs">
                STB
              </div>
              <span className="font-extrabold text-white tracking-widest uppercase font-display">STB LANKA</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              Trusted, objective, and compliant Marine Surveys, Cargo superintendence, and laboratory testing solutions available worldwide.
            </p>
            <p className="text-[10px] text-slate-500">
              © {new Date().getFullYear()} STB Lanka Inspection Services. All rights reserved. Registered in Colombo, Sri Lanka & Maldives.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-[11px] uppercase tracking-wider">Services Division</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li><button onClick={() => { handleNavigateToService("petroleum"); }} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Petroleum & Crude oil</button></li>
              <li><button onClick={() => { handleNavigateToService("bunkering"); }} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Bunker quantity & ROBs</button></li>
              <li><button onClick={() => { handleNavigateToService("container_inspections"); }} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Container inspections</button></li>
              <li><button onClick={() => { handleNavigateToService("laboratory_services"); }} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Laboratory assays</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-[11px] uppercase tracking-wider">Integrity Standards</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li><button onClick={() => setActiveTab("profile")} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Core Values</button></li>
              <li><button onClick={() => setActiveTab("insurance")} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Board Advisory List</button></li>
              <li><button onClick={() => setActiveTab("lab")} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">ISO/IEC 17025 conformity</button></li>
              <li><button onClick={() => setActiveTab("home")} className="hover:text-cyan-400 transition-colors text-left cursor-pointer">Achievements Portfolio</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-[11px] uppercase tracking-wider">Mobilization Headquarters</h4>
            <p className="text-slate-300 font-semibold leading-relaxed">[ Colombo Headquarters ]<br />STB Lanka, Colombo Terminal Ports, Sri Lanka<br />Helpline: +94 76 767 6331</p>
            <div className="pt-1">
              <span className="inline-block px-2.5 py-1 text-[9px] font-bold text-cyan-455 bg-cyan-450/5 border border-cyan-400/20 rounded-md">
                ● ALWAYS OPERATIONAL
              </span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
