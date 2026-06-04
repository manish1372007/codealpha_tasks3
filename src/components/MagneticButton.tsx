import React, { useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  id?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  onClick,
  className = "",
  id,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  // Motion coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Pure buttery-smooth mechanical springs config
  const springConfig = { damping: 15, stiffness: 120, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const button = buttonRef.current;
    if (!button) return;

    // Relative mouse coordinate translation
    const { clientX, clientY } = e;
    const { left, top, width, height } = button.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Attract vector (clamped limits)
    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      id={id}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative cursor-pointer select-none transition-shadow ${className}`}
      style={{
        x: springX,
        y: springY,
      }}
      whileTap={{ scale: 0.96 }}
    >
      {/* Dynamic expanding gradient aura on hover */}
      <span
        className={`absolute inset-0 bg-gradient-to-r from-cyber-cyan/20 to-cyber-purple/20 rounded-md transition-opacity duration-300 blur-md pointer-events-none ${
          hovered ? "opacity-100 scale-105" : "opacity-0"
        }`}
      />
      
      {/* Main button label wrappers */}
      <span className="relative z-10 flex items-center justify-center space-x-2">
        {children}
      </span>
    </motion.button>
  );
}
