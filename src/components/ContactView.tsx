import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, Clock, MapPin, Send, HelpCircle, CheckCircle, Calendar, RefreshCw } from "lucide-react";
import { BOARD_MEMBERS, SERVICES_LIST } from "../data";
import { SimulationRequest } from "../types";
import SlidingButton from "./SlidingButton";

interface ContactViewProps {
  preSelectedServiceTitle?: string;
}

export default function ContactView({ preSelectedServiceTitle = "" }: ContactViewProps) {
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState(preSelectedServiceTitle || SERVICES_LIST[0].title);
  const [urgency, setUrgency] = useState<'Medium' | 'High' | 'Immediate (AOG/Bunker)'>("High");
  const [port, setPort] = useState("Colombo Port");
  const [comments, setComments] = useState("");
  const [simulatedRequests, setSimulatedRequests] = useState<SimulationRequest[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load existing simulated requests from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("stb_simulated_dispatches");
    if (saved) {
      try {
        setSimulatedRequests(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Update preSelectedServiceTitle if search changes
  useEffect(() => {
    if (preSelectedServiceTitle) {
      setServiceType(preSelectedServiceTitle);
    }
  }, [preSelectedServiceTitle]);

  // Simulate progress of surveyor assignments
  useEffect(() => {
    if (simulatedRequests.length === 0) return;

    const timer = setInterval(() => {
      let changed = false;
      const updated = simulatedRequests.map((req) => {
        if (req.status === "Pending Assignment") {
          changed = true;
          return { ...req, status: "Surveyor Deployed" as const };
        } else if (req.status === "Surveyor Deployed") {
          changed = true;
          return { ...req, status: "Lab Testing" as const };
        } else if (req.status === "Lab Testing") {
          changed = true;
          return { ...req, status: "Report Generated" as const };
        }
        return req;
      });

      if (changed) {
        setSimulatedRequests(updated);
        localStorage.setItem("stb_simulated_dispatches", JSON.stringify(updated));
      }
    }, 15000); // Progress every 15 seconds for realistic feel

    return () => clearInterval(timer);
  }, [simulatedRequests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !email) return;

    const newRequest: SimulationRequest = {
      id: "STB-" + Math.floor(100000 + Math.random() * 900000),
      clientName,
      email,
      serviceType,
      urgency,
      port,
      comments,
      status: "Pending Assignment",
      timestamp: new Date().toLocaleTimeString()
    };

    const updated = [newRequest, ...simulatedRequests].slice(0, 5); // Keep last 5
    setSimulatedRequests(updated);
    localStorage.setItem("stb_simulated_dispatches", JSON.stringify(updated));

    // Clear form
    setClientName("");
    setEmail("");
    setComments("");
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleClearQueues = () => {
    setSimulatedRequests([]);
    localStorage.removeItem("stb_simulated_dispatches");
  };

  const serviceOptions = SERVICES_LIST.map((s) => s.title);

  return (
    <div id="contact-dispatch-desk" className="space-y-12">
      
      {/* 24x7 Banner */}
      <section className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl text-center space-y-4 backdrop-blur-md shadow-lg">
        <div className="mx-auto w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-450 animate-pulse">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 font-mono">SPOT REPS DISPATCH STATUS</span>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight leading-none mt-1">
            24 x 7 x 365 Operations Helpline
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed font-light">
            For immediate Quality control, Reliability, Consistency, and spot-mobilization in Sri Lanka and Maldives, our field representatives are standby all-year-round.
          </p>
        </div>
      </section>

      {/* Grid: Details & Simulator Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT PANEL: Directors, Ports, Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-6 backdrop-blur-md">
            <h3 className="font-extrabold text-white text-base tracking-tight pb-3 border-b border-white/10 flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Direct Emergency Contacts
            </h3>

            <div className="space-y-5">
              {BOARD_MEMBERS.map((dir) => (
                <div key={dir.name} className="space-y-1.5 p-3.5 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl text-xs">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-white text-sm tracking-tight">{dir.name}</span>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400">{dir.role}</span>
                  </div>
                  <div className="flex flex-col gap-1.5 pt-1 text-slate-300 font-light">
                    <a href={`tel:${dir.phone}`} className="flex items-center gap-1.5 hover:text-cyan-455 transition-colors">
                      <Phone className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{dir.phone}</span>
                    </a>
                    <a href={`mailto:${dir.email}`} className="flex items-center gap-1.5 hover:text-cyan-455 transition-colors break-all">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{dir.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regional Ports Coverage */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 backdrop-blur-md">
            <h4 className="font-extrabold text-white text-xs tracking-wider uppercase">Regional Mobilization Limits</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Colombo Port Hub", desc: "STB HQ Location" },
                { name: "Galle Anchorage", desc: "South Corridor" },
                { name: "Trincomalee Deep-Sea", desc: "Eastern Hub" },
                { name: "Hambantota Port", desc: "Emerging Corridor" },
                { name: "Malé Terminal", desc: "Maldives Operations" }
              ].map((port) => (
                <div key={port.name} className="p-3 bg-white/5 border border-white/5 rounded-xl hover:border-white/10 transition-all">
                  <p className="font-bold text-white text-xs whitespace-nowrap">{port.name}</p>
                  <p className="text-[10px] text-slate-400 font-light mt-0.5">{port.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Dispatch Request Simulator */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 space-y-8">
          <div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block mb-0.5 font-mono">INSTANT DEMO DESK</span>
            <h3 className="text-xl font-bold text-white tracking-tight">Cargo Survey Dispatch Simulator</h3>
            <p className="text-xs text-slate-400 font-light">Fill in details below to mock-request a surveyor and monitor their deployment status in our active queue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">Client Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shell Marine, Hamburg"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyan-400 text-sm text-white rounded-xl outline-none transition-all focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">Contractor Email *</label>
                <input
                  type="email"
                  required
                  placeholder="name@corporation.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyan-400 text-sm text-white rounded-xl outline-none transition-all focus:ring-1 focus:ring-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">Requested Activity Capability *</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyan-400 text-sm text-white rounded-xl outline-none transition-all focus:ring-1 focus:ring-cyan-400"
                >
                  {serviceOptions.map((title) => (
                    <option key={title} value={title} className="bg-slate-900 text-white text-xs">
                      {title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">Urgency Level *</label>
                  <select
                    value={urgency}
                    onChange={(e: any) => setUrgency(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 text-sm text-white rounded-xl outline-none focus:border-cyan-400 transition-all focus:ring-1 focus:ring-cyan-400"
                  >
                    <option value="Medium">Medium Priority</option>
                    <option value="High">High Urgency</option>
                    <option value="Immediate (AOG/Bunker)">Immediate (AOC/Bunker)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">Target Cargo Port *</label>
                  <select
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 text-sm text-white rounded-xl outline-none focus:border-cyan-400 transition-all focus:ring-1 focus:ring-cyan-400"
                  >
                    <option value="Colombo Port">Colombo Port</option>
                    <option value="Galle Port">Galle Port</option>
                    <option value="Trincomalee Port">Trincomalee Port</option>
                    <option value="Hambantota Port">Hambantota Port</option>
                    <option value="Malé Port">Malé Port Maldives</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">Surveyor Directive or Flight Details</label>
              <textarea
                placeholder="Include cargo weights, anchorage position numbers, or flight consolidation details if applicable..."
                rows={2}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 hover:border-white/20 focus:border-cyan-400 text-sm text-white rounded-xl outline-none transition-all focus:ring-1 focus:ring-cyan-400 font-light"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <SlidingButton
                variant="accent"
                icon="Send"
                type="submit"
                className="w-full sm:w-auto"
              >
                Dispatch Survey Simulator
              </SlidingButton>
              
              <AnimatePresence>
                {isSubmitted && (
                  <motion.p
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-cyan-400 font-semibold flex items-center gap-1"
                  >
                    <CheckCircle className="w-4 h-4 text-cyan-400" />
                    Simulated dispatch successfully added to monitor.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>

          {/* Simulated List Queue Monitor */}
          <div className="pt-6 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-white tracking-widest uppercase flex items-center gap-1.5 font-mono">
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                Live Surveyor Deployment Monitor (MOCK QUEUE)
              </h4>
              {simulatedRequests.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearQueues}
                  className="text-[10px] text-slate-400 hover:text-red-400 font-bold uppercase transition-colors cursor-pointer"
                >
                  Clear Queue
                </button>
              )}
            </div>

            {simulatedRequests.length > 0 ? (
              <div className="space-y-3.5">
                {simulatedRequests.map((req) => (
                  <div key={req.id} className="bg-white/5 p-4 border border-white/5 rounded-xl space-y-3">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-black font-mono text-slate-500 uppercase tracking-widest">{req.id}</span>
                        <p className="font-bold text-white text-xs">{req.serviceType}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 text-[9px] font-bold rounded-md font-mono ${
                          req.urgency === 'Immediate (AOG/Bunker)' 
                            ? 'bg-red-500/15 text-red-400 border border-red-500/20' 
                            : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                        }`}>
                          {req.urgency}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold font-mono">{req.timestamp}</span>
                      </div>
                    </div>

                    {/* Progress slider tracker */}
                    <div className="space-y-1.5 pt-1">
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden flex">
                        <div className={`h-full rounded-full transition-all duration-1000 ${
                          req.status === 'Pending Assignment' ? 'w-1/4 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]' :
                          req.status === 'Surveyor Deployed' ? 'w-2/4 bg-cyan-400' :
                          req.status === 'Lab Testing' ? 'w-3/4 bg-blue-400' :
                          'w-full bg-teal-400'
                        }`} />
                      </div>
                      
                      <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                        <span className={req.status === 'Pending Assignment' ? 'text-cyan-400' : ''}>1. Dispatched</span>
                        <span className={req.status === 'Surveyor Deployed' ? 'text-cyan-400' : ''}>2. Surveyor Deployed</span>
                        <span className={req.status === 'Lab Testing' ? 'text-blue-400' : ''}>3. Lab Assays</span>
                        <span className={req.status === 'Report Generated' ? 'text-teal-400' : ''}>4. Report Issued</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-relaxed italic font-light">
                      Client: {req.clientName} | Port: {req.port} {req.comments && `| Note: "${req.comments}"`}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 bg-white/5 border border-white/5 rounded-xl text-center text-slate-500 text-xs font-light">
                <span>No simulated dispatches active. Command a demo request above to monitor real-time surveyor status.</span>
              </div>
            )}
          </div>

        </div>

      </section>

    </div>
  );
}
