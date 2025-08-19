// src/components/vehicles/CollapsibleSection.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Minus, Plus } from "lucide-react";

interface CollapsibleSectionProps {
    title: string;
    children: React.ReactNode;
}

export default function CollapsibleSection({ title, children }: CollapsibleSectionProps) {
    const [isOpen, setIsOpen] = useState(true);
    const [height, setHeight] = useState("auto");
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && contentRef.current) {
            setHeight(`${contentRef.current.scrollHeight}px`);
        } else {
            setHeight("0px");
        }
    }, [isOpen]);

    return (
        <div className="bg-[#F7F7F7] p-3 rounded-lg">
            {/* Header */}
            <div
                className="flex justify-between items-center mb-3 cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="font-semibold text-sm">{title}</h3>
                {isOpen ? <Minus /> : <Plus />}
            </div>

            {/* Animated Content */}
            <div
                className="transition-all duration-300 ease-in-out overflow-hidden"
                style={{ height, opacity: isOpen ? 1 : 0 }}
            >
                <div ref={contentRef} className="pb-1">
                    {children}
                </div>
            </div>
        </div>
    );
}
