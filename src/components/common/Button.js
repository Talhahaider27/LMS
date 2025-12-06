import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Button = ({
    href,
    onClick,
    children,
    className = "",
    icon = <ArrowRight size={20} />
}) => {
    // Default styles matching the requested design
    // bg-[#7AC2F9] (Blue), text-[#191919] (Black content), Pill shape
    // Arrow circle: bg-[#191919] (Black), text-white

    // User asked for "button ke content ka color bhi black rakho".
    // I am assuming this means the main text.

    const Component = href ? Link : 'button';
    const props = href ? { href } : { onClick };

    return (
        <Component
            {...props}
            className={`group inline-flex items-center bg-[#7AC2F9] text-[#191919] rounded-full pl-8 pr-2 py-2 transition-all hover:bg-blue-300 ${className}`}
        >
            <span className="font-semibold text-lg mr-4">{children}</span>
            <span className="w-10 h-10 rounded-full bg-[#191919] text-white flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                {icon}
            </span>
        </Component>
    );
};

export default Button;
