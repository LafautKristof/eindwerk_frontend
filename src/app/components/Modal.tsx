//app/components/Modal.tsx
"use client";

import { ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
    children: ReactNode;
    onClose: () => void;
}

export function Modal({ children, onClose }: ModalProps) {
    const elRef = useRef(document.createElement("div"));
    useEffect(() => {
        const el = elRef.current!;
        document.body.appendChild(el);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.removeChild(el);
            document.body.style.overflow = prev;
        };
    }, []);

    return createPortal(
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
            <div
                className="relative z-[10000] bg-white rounded-lg shadow-lg overflow-auto max-h-full w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>,
        elRef.current
    );
}
