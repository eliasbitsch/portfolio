'use client';

import React from 'react';
import { useInView } from 'react-intersection-observer';

/**
 * Eine Abschnittsueberschrift fuer die ganze Seite: gleiche Groesse, gleiche
 * Ausrichtung und ein Unterstrich mit fester Breite. Vorher lief der Strich
 * auf Textbreite, dadurch war er unter "Publications" doppelt so lang wie
 * unter "About".
 */
export default function SectionHeading({ children }: { children: React.ReactNode }) {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
        rootMargin: '0px 0px -5% 0px',
    });

    return (
        <h2
            ref={ref}
            className={`reveal ${inView ? 'animate' : ''} mb-1 text-3xl font-bold text-white md:text-4xl`}
        >
            {children}
            <span className="mt-2 block h-[3px] w-24 rounded-full bg-brand" />
        </h2>
    );
}
