import React, { useState } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";

interface SlidingButtonProps {
  id?: string;
  onClick?: () => void;
  children: React.ReactNode;
  icon?: keyof typeof Icons;
  variant?: "primary" | "secondary" | "accent" | "dark";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function SlidingButton({
  id,
  onClick,
  children,
  icon,
  variant = "primary",
  disabled = false,
  type = "button",
  className = "",
}: SlidingButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Dynamic Lucide selection
  const IconComponent = icon ? Icons[icon] as React.ComponentType<{ className?: string }> : null;

  const bgStyles = {
    primary: {
      btn: "border-white/10 text-white bg-white/5 backdrop-blur-md overflow-hidden relative",
      slide: "bg-cyan-500 text-slate-950",
      iconColor: "text-cyan-400 group-hover:text-slate-950"
    },
    secondary: {
      btn: "border-white/5 text-slate-300 bg-white/5 backdrop-blur-sm overflow-hidden relative",
      slide: "bg-white/10",
      iconColor: "text-slate-400 group-hover:text-cyan-400"
    },
    accent: {
      btn: "border-cyan-400 text-slate-900 bg-cyan-500 font-bold overflow-hidden relative shadow-[0_0_15px_rgba(6,182,212,0.4)]",
      slide: "bg-cyan-400",
      iconColor: "text-slate-900 group-hover:text-slate-950"
    },
    dark: {
      btn: "border-white/10 text-slate-300 bg-slate-950/40 backdrop-blur-md overflow-hidden relative",
      slide: "bg-cyan-500/20",
      iconColor: "text-cyan-400 group-hover:text-cyan-300"
    }
  };

  return (
    <button
      id={id}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex items-center justify-center gap-2 px-6 py-3 border rounded-xl transition-all duration-300 cursor-pointer ${bgStyles[variant].btn} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {/* Dynamic Slide Background */}
      <motion.div
        className={`absolute inset-y-0 left-0 w-full z-0 origin-left ${bgStyles[variant].slide}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {IconComponent && (
          <motion.span
            animate={{ x: isHovered ? [0, -3, 2, 0] : 0 }}
            transition={{ duration: 0.4 }}
            className={`transition-colors duration-300 ${bgStyles[variant].iconColor}`}
          >
            <IconComponent className="w-5 h-5" />
          </motion.span>
        )}
        <span className="font-medium tracking-wide">{children}</span>
      </span>
    </button>
  );
}
