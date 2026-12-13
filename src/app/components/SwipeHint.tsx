'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/*
  Wischhinweis, wie man ihn von Instagram und TikTok kennt.

  Ein Finger faehrt von rechts nach links, dann zeigt ein Pfeil nach
  unten. Beides wiederholt sich, solange niemand gewischt hat, und ist
  danach fuer immer weg. Ein Hinweis, der jedes Mal wieder erscheint,
  ist kein Hinweis mehr, sondern eine Belaestigung.

  Liegt ueber dem Inhalt, faengt aber keine Beruehrung ab. Wer sofort
  wischt, merkt nichts davon.
*/

const SPEICHER = 'reel-hint-gesehen';

export default function SwipeHint({ aktiv }: { aktiv: boolean }) {
    const [zeigen, setZeigen] = useState(false);

    useEffect(() => {
        if (!aktiv) return;
        let gesehen = false;
        try {
            gesehen = localStorage.getItem(SPEICHER) === '1';
        } catch {
            // Privates Fenster oder gesperrter Speicher. Dann eben zeigen.
        }
        if (gesehen) return;
        // Kurz warten: wer von selbst wischt, braucht keinen Hinweis.
        const t = setTimeout(() => setZeigen(true), 1200);
        return () => clearTimeout(t);
    }, [aktiv]);

    useEffect(() => {
        if (!zeigen) return;
        const merken = () => {
            try {
                localStorage.setItem(SPEICHER, '1');
            } catch {
                /* egal */
            }
            setZeigen(false);
        };
        window.addEventListener('touchstart', merken, { once: true, passive: true });
        window.addEventListener('wheel', merken, { once: true, passive: true });
        return () => {
            window.removeEventListener('touchstart', merken);
            window.removeEventListener('wheel', merken);
        };
    }, [zeigen]);

    if (!zeigen) return null;

    return (
        <div className="pointer-events-none absolute top-0 right-0 bottom-[48%] left-0 z-[5] flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <div className="flex flex-col items-center gap-2">
                    <div className="relative flex h-[54px] w-[150px] flex-row items-center justify-center gap-0">
                        {/* Die Hand faehrt nach links und verblasst dabei an
                            den Enden, damit es wie eine Bewegung wirkt und
                            nicht wie ein springendes Symbol. */}
                        <motion.div
                            className="absolute text-[34px]"
                            initial={{ x: 46, opacity: 0 }}
                            animate={{ x: [46, 46, -46, -46], opacity: [0, 1, 1, 0] }}
                            transition={{ duration: 1.9, times: [0, 0.18, 0.78, 1], repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
                        >
                            👆
                        </motion.div>
                        <motion.div
                            className="absolute h-0.5 w-[92px] rounded-full bg-white/36"
                            initial={{ scaleX: 0, originX: 1 }}
                            animate={{ scaleX: [0, 1, 1, 0] }}
                            transition={{ duration: 1.9, times: [0, 0.35, 0.78, 1], repeat: Infinity, repeatDelay: 0.5, ease: 'easeInOut' }}
                        />
                    </div>
                    <div className="rounded-full bg-black/64 px-3 py-1.5 text-sm font-medium text-white/92 backdrop-blur-[6px]">
                        Swipe for photos and videos
                    </div>
                </div>

                <div className="flex flex-col items-center gap-1">
                    <motion.div
                        className="text-[22px] text-white/80"
                        animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                    >
                        ⌄
                    </motion.div>
                    <div className="rounded-full bg-black/48 px-3 py-1 text-xs text-white/80 backdrop-blur-[6px]">
                        Scroll for the next project
                    </div>
                </div>
            </div>
        </div>
    );
}
