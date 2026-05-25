import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Search, Compass, ShieldAlert, FlaskConical, Scale, Ship, Layers } from "lucide-react";
import { ACTIVITIES_LIST, SERVICES_LIST } from "../data";

interface ActivitiesGridProps {
  onNavigateToService: (serviceId: string) => void;
}

export default function ActivitiesGrid({ onNavigateToService }: ActivitiesGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const list = new Set(ACTIVITIES_LIST.map((item) => item.category));
    return ["All", ...Array.from(list)];
  }, []);

  const filteredItems = useMemo(() => {
    return ACTIVITIES_LIST.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Find corresponding detail page mappings
  const handleItemClick = (activityName: string) => {
    const nameLower = activityName.toLowerCase();
    
    // Manual mapping rules
    if (nameLower.includes("petroleum") || nameLower.includes("crude oil")) {
      onNavigateToService("petroleum");
    } else if (nameLower.includes("bunker") || nameLower.includes("sludge")) {
      onNavigateToService("bunkering");
    } else if (nameLower.includes("container inspection") || nameLower.includes("container condition") || nameLower.includes("equipment")) {
      onNavigateToService("container_inspections");
    } else if (nameLower.includes("commodity")) {
      onNavigateToService("bulk_commodities");
    } else if (nameLower.includes("tea")) {
      onNavigateToService("tea");
    } else if (nameLower.includes("agricultural") || nameLower.includes("wheat") || nameLower.includes("grains")) {
      onNavigateToService("agricultural_products");
    } else if (nameLower.includes("perishable")) {
      onNavigateToService("perishable_products");
    } else if (nameLower.includes("edible oil")) {
      onNavigateToService("edible_oils");
    } else if (nameLower.includes("coal")) {
      onNavigateToService("coal");
    } else if (nameLower.includes("fertilizer") || nameLower.includes("cement")) {
      onNavigateToService("fertilizer_cement");
    } else if (nameLower.includes("scrap")) {
      onNavigateToService("scrap");
    } else if (nameLower.includes("apparel") || nameLower.includes("garment")) {
      onNavigateToService("apparels");
    } else if (nameLower.includes("bad order") || nameLower.includes("damage")) {
      onNavigateToService("bad_order_cargo");
    } else if (nameLower.includes("reefer")) {
      onNavigateToService("reefer_containers");
    } else if (nameLower.includes("vessel")) {
      onNavigateToService("bulk_container_vessels");
    } else if (nameLower.includes("sea air") || nameLower.includes("consolidation")) {
      onNavigateToService("sea_air");
    } else if (nameLower.includes("hull")) {
      onNavigateToService("hull_machinery");
    } else if (nameLower.includes("mineral") || nameLower.includes("sand")) {
      onNavigateToService("minerals");
    } else if (nameLower.includes("pharmaceutical")) {
      onNavigateToService("pharmaceuticals");
    } else if (nameLower.includes("tanktainer") || nameLower.includes("gas free")) {
      onNavigateToService("tanktainers");
    } else if (nameLower.includes("machinery")) {
      onNavigateToService("used_machinery");
    } else if (nameLower.includes("laboratory") || nameLower.includes("analytical")) {
      onNavigateToService("laboratory_services");
    } else if (nameLower.includes("supervision")) {
      onNavigateToService("factory_supervisions");
    } else if (nameLower.includes("assessment")) {
      onNavigateToService("factory_assessments");
    } else if (nameLower.includes("stock")) {
      onNavigateToService("factory_stock_qc");
    } else {
      // Find default fallback matching category or first fallback
      onNavigateToService(SERVICES_LIST[0].id);
    }
  };

  const categoryIcons: { [key: string]: React.ReactNode } = {
    All: <Compass className="w-4 h-4 text-cyan-400" />,
    Energy: <Compass className="w-4 h-4 text-cyan-400" />,
    Marine: <Ship className="w-4 h-4 text-cyan-400" />,
    Laboratory: <FlaskConical className="w-4 h-4 text-cyan-400" />,
    Commodities: <Layers className="w-4 h-4 text-cyan-400" />,
    Industrial: <Scale className="w-4 h-4 text-cyan-400" />,
    Logistics: <Layers className="w-4 h-4 text-cyan-400" />,
    Insurance: <ShieldAlert className="w-4 h-4 text-cyan-400" />,
  };

  return (
    <div id="activities-grid" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/5 border border-white/10 backdrop-blur-md p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1 tracking-tight font-display">Areas of Activities</h2>
          <p className="text-sm text-slate-400 font-light">Discover STB Lanka's 29 operational and survey sectors.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
          <input
            type="text"
            placeholder="Search activities (e.g. bunker, cargo)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white rounded-xl transition-all outline-none"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wide uppercase rounded-lg border transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-cyan-500 border-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                : "bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/10 backdrop-blur-sm"
            }`}
          >
            {categoryIcons[cat] || <Compass className="w-3.5 h-3.5" />}
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02, duration: 0.35 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              onClick={() => handleItemClick(item.name)}
              className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 p-5 rounded-xl cursor-pointer transition-all duration-300 flex flex-col justify-between group relative overflow-hidden backdrop-blur-sm hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] animate-fade-in"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="relative z-10 space-y-4">
                <span className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-full font-mono">
                  {item.category}
                </span>
                <p className="font-semibold text-white group-hover:text-cyan-305 transition-colors tracking-tight text-sm leading-snug">
                  {item.name}
                </p>
              </div>

              <div className="mt-4 relative z-10 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-400 font-medium transition-colors">
                <span className="font-light">View Full Services Specs</span>
                <motion.span 
                  className="inline-block font-sans"
                  animate={{ x: 0 }}
                  whileHover={{ x: 3 }}
                >
                  &rarr;
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-xl p-12 text-center text-slate-400">
          <p className="text-base font-semibold text-white mb-1">No activities match your search</p>
          <p className="text-sm font-light">Try using simpler keywords like 'oil', 'coal', or 'factory'.</p>
        </div>
      )}
    </div>
  );
}
