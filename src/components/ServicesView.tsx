import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";
import { SERVICES_LIST } from "../data";
import SlidingButton from "./SlidingButton";

interface ServicesViewProps {
  initialServiceId?: string | null;
  onNavigateToRequest: (serviceTitle: string) => void;
}

export default function ServicesView({ initialServiceId, onNavigateToRequest }: ServicesViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_LIST[0].id);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const topRef = useRef<HTMLDivElement>(null);

  // Synchronize when redirected from Activities Grid
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
      // Smoothly scroll container into view
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [initialServiceId]);

  const categories = useMemo(() => {
    const list = new Set(SERVICES_LIST.map((item) => item.category));
    return ["All", ...Array.from(list)];
  }, []);

  const filteredServices = useMemo(() => {
    return SERVICES_LIST.filter((s) => {
      const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            s.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const activeService = useMemo(() => {
    return SERVICES_LIST.find((s) => s.id === selectedServiceId) || SERVICES_LIST[0];
  }, [selectedServiceId]);

  // Helper utility to render correct Lucide Icon
  const renderIcon = (iconName: string, className = "w-5 h-5") => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className={className} />;
    }
    return <Icons.FileText className={className} />;
  };

  return (
    <div ref={topRef} id="services-page" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT COLUMN: FILTER & LIST */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-2xl space-y-4">
          <h3 className="font-bold text-white tracking-tight text-lg">Survey Capabilities</h3>
          
          {/* Quick search input */}
          <div className="relative">
            <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-xs text-white rounded-xl transition-all outline-none"
            />
          </div>

          {/* Mini categories pill selection */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300"
                    : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable list of capabilities */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl overflow-hidden max-h-[500px] overflow-y-auto custom-scrollbar">
          {filteredServices.length > 0 ? (
            <div className="divide-y divide-white/5">
              {filteredServices.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`w-full text-left p-4 flex items-start gap-3 transition-all duration-300 relative cursor-pointer group ${
                      isSelected 
                        ? "bg-white/10 text-white" 
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    {/* Active highlight morph/bar */}
                    {isSelected && (
                      <motion.div
                        layoutId="activeServiceIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}

                    <span className={`p-2 rounded-lg border transition-colors duration-300 ${
                      isSelected 
                        ? "bg-cyan-500/15 border-cyan-500/35 text-cyan-400" 
                        : "bg-white/5 border-white/5 text-slate-500 group-hover:text-cyan-400"
                    }`}>
                      {renderIcon(service.icon, "w-4 h-4")}
                    </span>

                    <div className="space-y-1">
                      <p className="font-bold text-xs md:text-sm tracking-tight leading-tight group-hover:text-cyan-300 transition-colors">
                        {service.title}
                      </p>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{service.brief}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs">
              <Icons.SearchX className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <span>No specialized services match criteria.</span>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: CORRESPONDING SYSTEM ATTACHMENT DETAILS */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden"
          >
            {/* Visual subtle brand overlay */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/[0.015] rounded-bl-full pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
                  {renderIcon(activeService.icon, "w-6 h-6")}
                </span>
                <div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-cyan-455">
                    STB LANKA SURVEY DIVISION: {activeService.category}
                  </span>
                  <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
                    {activeService.title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Comprehensive Copied Content Description */}
            <div className="space-y-6">
              <div className="text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line bg-white/5 p-4 md:p-6 border border-white/5 rounded-xl font-light">
                {activeService.description}
              </div>

              {/* Unique selling points specific to independent surveys */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-2.5 p-3.5 bg-white/5 border border-white/5 rounded-xl text-xs">
                  <Icons.CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white mb-0.5 font-sans">24x7x365 Absolute Availability</p>
                    <p className="text-slate-400 font-light">Available at port premises, off-dock terminals, and outer anchorages.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-white/5 border border-white/5 rounded-xl text-xs">
                  <Icons.ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white mb-0.5 font-sans">Expert Verification & Calibrations</p>
                    <p className="text-slate-400 font-light">Approved protocols recognized by Port Authority and Global Underwriters.</p>
                  </div>
                </div>
              </div>

              {/* Call-to-action to dispatch a simulator request or direct call */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Independent Inspection Desk</p>
                  <p className="text-xs text-slate-300 font-light">Need immediate mobilization or laboratory analysis reporting?</p>
                </div>
                <div className="w-full sm:w-auto">
                  <SlidingButton
                    onClick={() => onNavigateToRequest(activeService.title)}
                    variant="accent"
                    icon="FileText"
                    className="w-full sm:w-auto"
                  >
                    Initiate Survey Dispatch
                  </SlidingButton>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
