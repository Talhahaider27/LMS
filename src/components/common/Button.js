import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Button = ({
  href,
  onClick,
  children,
  className = "",
  icon = <ArrowRight size={16} strokeWidth={2} />
}) => {
  const Component = href ? Link : "button";
  const props = href ? { href } : { onClick };

  return (
    <Component
      {...props}
      className={`group inline-flex items-center 
      bg-[#7AC2F9] text-black 
      rounded-full 
      pl-5 pr-0 py-1.5
      transition-all 
      hover:bg-[#6AB4ED]
      ${className}`}
      style={{ height: "38px" }}
    >
      <span className="font-semibold text-sm mr-3">{children}</span>

      {/* Circle touching the edge - color controlled by parent */}
      <span
        className={`w-10 h-10 rounded-full 
        flex items-center justify-center 
        -mr-1 transition-all
        ${className?.includes('bg-[#191919]') ? 'bg-white text-[#191919] group-hover:bg-gray-100' : 'bg-[#191919] text-white group-hover:bg-[#2a2a2a]'}`}
      >
        {icon}
      </span>
    </Component>
  );
};

export default Button;
