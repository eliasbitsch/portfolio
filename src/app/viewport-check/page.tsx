'use client';

import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

/*
  Kleine Messseite fuer echte Geraete.

  Damit man die Werte fuer ein Chrome-Custom-Device nicht raten muss:
  Seite am Geraet oeffnen, ablesen, eintragen. Einmal zusammengeklappt
  und einmal aufgeklappt, dann hat man beide Zustaende eines Foldables.

  Steht bewusst nicht im Menue. Sie ist ein Werkzeug, kein Inhalt.
*/

type Werte = Record<string, string>;

export default function ViewportCheck() {
    const [w, setW] = useState<Werte>({});

    useEffect(() => {
        const messen = () => {
            const vv = window.visualViewport;
            setW({
                'CSS-Breite (innerWidth)': String(window.innerWidth),
                'CSS-Hoehe (innerHeight)': String(window.innerHeight),
                'Device pixel ratio': String(window.devicePixelRatio),
                'Bildschirm (screen)': `${window.screen.width} x ${window.screen.height}`,
                'Sichtbares Fenster': vv ? `${Math.round(vv.width)} x ${Math.round(vv.height)}` : 'n/a',
                '100svh in Pixeln': String(
                    Math.round(
                        parseFloat(getComputedStyle(document.getElementById('svh-probe')!).height),
                    ),
                ),
                '100dvh in Pixeln': String(
                    Math.round(
                        parseFloat(getComputedStyle(document.getElementById('dvh-probe')!).height),
                    ),
                ),
                'Layout greift als': window.innerWidth >= 768 ? 'Desktop (ab 768)' : 'Handy (unter 768)',
                'Zeigergeraet': window.matchMedia('(pointer: coarse)').matches ? 'Finger' : 'Maus',
                'User agent': navigator.userAgent,
            });
        };
        messen();
        window.addEventListener('resize', messen);
        window.visualViewport?.addEventListener('resize', messen);
        return () => {
            window.removeEventListener('resize', messen);
            window.visualViewport?.removeEventListener('resize', messen);
        };
    }, []);

    const th = 'h-auto border-b border-gray-700 px-4 py-1 text-start font-heading text-xs leading-4 font-bold tracking-wider text-gray-400 uppercase';
    const td = 'border-b border-gray-700 px-4 py-2 text-sm leading-4';

    return (
        <div className="mx-auto max-w-[700px] p-5">
            {/* Messfuehler, unsichtbar, aber mit echter Hoehe */}
            <div id="svh-probe" className="pointer-events-none absolute top-0 left-0 h-svh w-px opacity-0" />
            <div id="dvh-probe" className="pointer-events-none absolute top-0 left-0 h-dvh w-px opacity-0" />

            <div className="flex flex-col items-stretch gap-4">
                <h2 className="font-heading text-2xl leading-[1.33] font-bold md:text-3xl md:leading-[1.2]">Viewport check</h2>
                <div className="text-sm text-gray-400">
                    Werte dieses Geraets. Bei einem Foldable einmal zugeklappt und einmal
                    aufgeklappt ablesen, dann hat man beide Zustaende fuer ein eigenes
                    Geraet in den Chrome-Entwicklerwerkzeugen.
                </div>
                <Table className="border-collapse text-base tabular-nums lining-nums">
                    <TableHeader className="[&_tr]:border-b-0">
                        <TableRow className="border-b-0 hover:bg-transparent">
                            <TableHead className={th}>Wert</TableHead>
                            <TableHead className={th}>Messung</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {Object.entries(w).map(([k, v]) => (
                            <TableRow key={k} className="border-b-0 hover:bg-transparent">
                                <TableCell className={`${td} whitespace-nowrap`}>{k}</TableCell>
                                <TableCell className={`${td} whitespace-normal`}>
                                    <code className="inline-block rounded-sm bg-[rgba(226,232,240,0.16)] px-[0.2em] font-mono text-xs break-all whitespace-pre-wrap text-gray-200">
                                        {v}
                                    </code>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
