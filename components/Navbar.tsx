"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
    motion,
    AnimatePresence,
    useScroll,
    useMotionValueEvent,
} from "framer-motion"; // Reverting to framer-motion for maximum compatibility

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface NavbarProps {
    children: React.ReactNode;
    className?: string;
}

interface NavBodyProps {
    children: React.ReactNode;
    className?: string;
    visible?: boolean;
}

interface NavItemsProps {
    items: {
        name: string;
        link: string;
    }[];
    className?: string;
    onItemClick?: () => void;
}

interface MobileNavProps {
    children: React.ReactNode;
    className?: string;
    visible?: boolean;
}

interface MobileNavHeaderProps {
    children: React.ReactNode;
    className?: string;
}

interface MobileNavMenuProps {
    children: React.ReactNode;
    className?: string;
    isOpen: boolean;
    onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
    const { scrollY } = useScroll();
    const [visible, setVisible] = useState<boolean>(true);
    const [isSmall, setIsSmall] = useState<boolean>(false);
    
    // Initial check on mount
    React.useEffect(() => {
        const current = scrollY.get();
        setIsSmall(current > 50);
        setVisible(true);
    }, [scrollY]);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest < 50) {
            setIsSmall(false);
            setVisible(true);
        } else {
            setIsSmall(true);
            setVisible(true);
        }
    });

    return (
        <motion.div
            animate={{
                y: 0,
                opacity: 1,
            }}
            transition={{
                duration: 0.5,
                ease: [0.23, 1, 0.32, 1],
            }}
            className={cn("fixed inset-x-0 top-0 z-[110] w-full", className)}
        >
            {React.Children.map(children, (child) =>
                React.isValidElement(child)
                    ? React.cloneElement(
                        child as React.ReactElement<{ visible?: boolean }>,
                        { visible: isSmall },
                    )
                    : child,
            )}
        </motion.div>
    );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
    return (
        <motion.div
            animate={{
                backdropFilter: "blur(12px)",
                boxShadow:
                    "0 8px 32px rgba(0, 0, 0, 0.35), 0 1px 0 rgba(255, 255, 255, 0.08) inset",
                width: visible ? "760px" : "min(1180px, 92%)",
                y: visible ? 16 : 12,
                paddingLeft: "20px",
                paddingRight: "20px",
            }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
            }}
            className={cn(
                "relative z-[60] mx-auto hidden px-5 py-2 md:flex flex-row items-center justify-between self-start rounded-full bg-neutral-900/70 backdrop-blur-md border border-white/10 transition-colors",
                visible && "bg-neutral-900/85 border-white/15 shadow-2xl",
                className,
            )}
        >
            {children}
        </motion.div>
    );
};

export const NavItems = ({ items, className, onItemClick, visible }: NavItemsProps & { visible?: boolean }) => {
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <motion.div
            onMouseLeave={() => setHovered(null)}
            className={cn(
                "hidden md:flex flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium transition duration-200",
                visible ? "relative h-10" : "flex-1",
                className,
            )}
        >
            {items.map((item, idx) => (
                    <a
                        onMouseEnter={() => setHovered(idx)}
                        onClick={onItemClick}
                        className="relative px-4 py-2 text-zinc-300 hover:text-white transition-colors"
                        key={`link-${idx}`}
                        href={item.link}
                    >
                    <AnimatePresence>
                        {hovered === idx && (
                            <motion.div
                                layoutId="hovered"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="absolute inset-0 h-full w-full rounded-full bg-white/5 z-0"
                            />
                        )}
                    </AnimatePresence>
                    <span className="relative z-20 whitespace-nowrap">{item.name}</span>
                </a>
            ))}
        </motion.div>
    );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
    return (
        <motion.div
            animate={{
                backdropFilter: "blur(12px)",
                boxShadow:
                    "0 8px 32px rgba(0, 0, 0, 0.35), 0 1px 0 rgba(255, 255, 255, 0.08) inset",
                width: visible ? "90%" : "92%",
                paddingRight: "14px",
                paddingLeft: "14px",
                borderRadius: "1.5rem",
                y: visible ? 16 : 12,
            }}
            transition={{
                type: "spring",
                stiffness: 220,
                damping: 30,
            }}
            className={cn(
                "relative z-50 mx-auto flex flex-col items-center justify-between bg-neutral-900/70 backdrop-blur-md border border-white/10 py-3 md:hidden transition-colors",
                visible && "bg-neutral-900/85 border-white/15 shadow-2xl",
                className,
            )}
        >
            {children}
        </motion.div>
    );
};

export const MobileNavHeader = ({
    children,
    className,
}: MobileNavHeaderProps) => {
    return (
        <div
            className={cn(
                "flex w-full flex-row items-center justify-between",
                className,
            )}
        >
            {children}
        </div>
    );
};

export const MobileNavMenu = ({
    children,
    className,
    isOpen,
    onClose,
}: MobileNavMenuProps) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={cn(
                        "absolute inset-x-0 top-16 z-50 flex w-full flex-col items-start justify-start gap-4 rounded-3xl bg-neutral-900 p-8 border border-white/10 shadow-2xl",
                        className,
                    )}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export const MobileNavToggle = ({
    isOpen,
    onClick,
}: {
    isOpen: boolean;
    onClick: () => void;
}) => {
    return (
        <button 
            onClick={onClick} 
            className="p-2 text-white"
            aria-label={isOpen ? "Close menu" : "Open menu"}
        >
            {isOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
        </button>
    );
};

export const NavbarLogo = ({ visible }: { visible?: boolean }) => {
    return (
        <Link
            href="/"
            className="relative z-20 flex items-center gap-2"
        >
            <span className="text-xl font-bold tracking-tight text-white uppercase">
                AMBER<span className="text-white/80">BISHT</span>
            </span>
        </Link>
    );
};

export const NavbarButton = ({
    href,
    as: Tag = "a",
    children,
    className,
    variant = "primary",
    ...props
}: {
    href?: string;
    as?: React.ElementType;
    children: React.ReactNode;
    className?: string;
    variant?: "primary" | "secondary" | "dark" | "gradient" | "pink" | "hireme";
} & (
        | React.ComponentPropsWithoutRef<"a">
        | React.ComponentPropsWithoutRef<"button">
    )) => {
    const baseStyles =
        "px-6 py-2.5 rounded-full text-sm font-bold relative cursor-pointer transition-all duration-300 inline-block text-center active:scale-95 whitespace-nowrap";

    const variantStyles = {
        primary:
            "bg-white text-black hover:bg-neutral-200 shadow-[0_0_24px_rgba(255,255,255,0.1)]",
        secondary: "bg-transparent text-white border border-white/10 hover:bg-white/5",
        dark: "bg-black text-white border border-white/10 hover:bg-neutral-900",
        gradient:
            "bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]",
        pink: "bg-brand-pink text-brand-bg shadow-lg shadow-brand-pink/20 glow-pink hover:brightness-110",
        hireme: "bg-red-600 text-white hover:bg-red-700 shadow-[0_0_24px_rgba(239,68,68,0.3)] border border-red-500/50",
    };

    const Component = Tag as any;
    return (
        <Component
            href={href || undefined}
            className={cn(baseStyles, variantStyles[variant], className)}
            {...props}
        >
            {children}
        </Component>
    );
};
