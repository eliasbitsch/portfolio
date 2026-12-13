'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import VideoPlayer from './VideoPlayer';

/*
  Bildleiste an der Projektkarte, Klick oeffnet gross.

  Bewusst kein Karussell, das von allein weiterspringt. Wer eine
  Projektbeschreibung liest, will nicht, dass sich daneben etwas bewegt.
  Die Leiste steht still, bis jemand sie anfasst.

  Die grossen Fassungen und die Videos haengen an `preload="none"` und
  werden erst geladen, wenn die Lightbox offen ist. Sonst laegen bei
  zwoelf Projekten hundert Megabyte auf der Startseite.
*/

/* `ton`: das Video hat eine Tonspur, die man hoeren soll. Dann gibt es
   einen Lautsprecher-Knopf, sonst bleibt alles stumm wie bisher. */
export type MediaItem = { src: string; thumb: string; type: 'image' | 'video'; ton?: boolean };

// Former Chakra IconButton, size md, variant ghost, white on the dark backdrop.
const lightboxBtn = 'size-10 min-w-10 rounded-md p-0 text-base font-semibold text-white hover:bg-white/8 hover:text-white dark:hover:bg-white/8';

/* Renders into document.body after mount, like the former Chakra Portal. */
function BodyPortal({ children }: { children: React.ReactNode }) {
    const imBrowser = useSyncExternalStore(
        () => () => undefined,
        () => true,
        () => false,
    );
    return imBrowser ? createPortal(children, document.body) : null;
}

export default function Gallery({
    items,
    title,
    hero,
    heroItem,
}: {
    items: MediaItem[];
    title: string;
    /* Das eigene Bild der Karte. Ist es gesetzt, wird die Medienflaeche
       selbst zum Blaetterwerk: seitlich wischen zeigt die naechsten
       Aufnahmen an Ort und Stelle, ein Tippen vergroessert. Die Leiste
       sitzt dann direkt darunter und nicht am Fuss der Karte. */
    hero?: React.ReactNode;
    /* Das Kartenmedium als vollwertiger Eintrag. Es dient zweierlei:
       es wird aus der Galerieliste gefiltert, damit es nicht doppelt
       erscheint, und es ist die erste Seite der Lightbox. Vorher war es
       dort gar nicht enthalten, und ein Klick auf die Karte oeffnete
       deshalb das falsche Bild. */
    heroItem?: MediaItem;
}) {
    const [open, setOpen] = useState<number | null>(null);
    const [seite, setSeite] = useState(0);
    const spur = useRef<HTMLDivElement>(null);

    // Wenn das Kartenbild selbst aus der Galerie stammt, darf es nicht
    // ein zweites Mal als eigene Seite auftauchen. Sonst blaettert man
    // durch und sieht dasselbe Foto zweimal.
    const ohneDoppel = heroItem ? items.filter(m => m.src !== heroItem.src) : items;
    // Die Liste, durch die die Lightbox blaettert. Mit Kopfmedium vorne,
    // damit Seite und Lightbox dieselbe Reihenfolge haben.
    const lightbox = heroItem ? [heroItem, ...ohneDoppel] : ohneDoppel;
    const anzahl = lightbox.length;

    const zuSeite = (i: number) => {
        const el = spur.current;
        if (!el) return;
        el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
    };

    const zeigen = useCallback(
        (richtung: number) => {
            setOpen(i => (i === null ? null : (i + richtung + anzahl) % anzahl));
        },
        [anzahl],
    );

    useEffect(() => {
        if (open === null) return;
        const taste = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(null);
            if (e.key === 'ArrowRight') zeigen(1);
            if (e.key === 'ArrowLeft') zeigen(-1);
        };
        window.addEventListener('keydown', taste);
        // Hintergrund festhalten, sonst scrollt die Seite unter der
        // Lightbox weg und man landet nach dem Schliessen woanders.
        const vorher = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', taste);
            document.body.style.overflow = vorher;
        };
    }, [open, zeigen]);

    // Frueher stand hier ein Abbruch, sobald keine Medien da sind. Das
    // hat bei Projekten ohne Galerie auch das Kartenbild verschluckt,
    // denn seit dem Umbau haengt es an dieser Komponente. Ohne Medien
    // wird jetzt nur der Kopfinhalt gezeigt, ohne Blaetterwerk.
    if ((!items || items.length === 0) && !hero) return null;
    const aktuell = open === null ? null : lightbox[open];

    const seiten = hero ? [null, ...ohneDoppel] : ohneDoppel;

    return (
        <>
            {hero && (
                <div className="relative">
                <div
                    ref={spur}
                    onScroll={() => {
                        const el = spur.current;
                        if (el) setSeite(Math.round(el.scrollLeft / el.clientWidth));
                    }}
                    className="flex h-[300px] snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-t-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {seiten.map((m, i) => (
                        <div
                            key={m ? m.src : 'hero'}
                            className="relative h-full w-full shrink-0 cursor-zoom-in snap-start snap-always overflow-hidden"
                            onClick={() => setOpen(i)}
                        >
                            {m === null ? (
                                hero
                            ) : (
                                /* Bei Videos nur das Standbild zeigen. Das
                                   Video selbst laeuft in der Lightbox, hier
                                   wuerde es nur Bandbreite kosten. */
                                // eslint-disable-next-line @next/next/no-img-element -- plain img as before
                                <img src={m.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Zaehler oben rechts, so wie bei Instagram. Sagt sofort,
                    wie viel noch kommt, ohne dass man die Punkte zaehlen
                    muss. */}
                {seiten.length > 1 && (
                    <div className="pointer-events-none absolute top-2.5 right-2.5 z-[2] rounded-full bg-black/64 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-[6px]">
                        {seite + 1} / {seiten.length}
                    </div>
                )}

                {/* Punkte im Bild, so wie man es von Instagram kennt. Sie
                    sagen zugleich, dass es seitlich weitergeht, und
                    brauchen keine eigene Zeile unter der Karte. */}
                {seiten.length > 1 && seiten.length <= 8 && (
                    <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-row items-center gap-1.5 rounded-full bg-black/48 px-2.5 py-1.5 backdrop-blur-[6px]">
                        {seiten.map((_, i) => (
                            <div
                                key={i}
                                className={cn(
                                    'h-1.5 rounded-full transition-[width,background-color] duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1),ease]',
                                    i === seite ? 'w-4 bg-white' : 'w-1.5 bg-white/48'
                                )}
                            />
                        ))}
                    </div>
                )}
                </div>
            )}

            {!hero && (
            <div className="mt-4 flex flex-row items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-[3px] [&::-webkit-scrollbar-thumb]:bg-[#4A5568]">
                {ohneDoppel.map((m, i) => (
                    <button
                        key={m.src}
                        type="button"
                        onClick={() => (hero ? zuSeite(i + 1) : setOpen(i))}
                        aria-label={`${title}, Bild ${i + 1} von ${anzahl} vergroessern`}
                        className={cn(
                            'relative h-16 w-[86px] shrink-0 overflow-hidden rounded-md border border-solid transition-[transform,border-color] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brand',
                            hero && seite === i + 1 ? 'border-brand' : 'border-white/16'
                        )}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element -- plain img as before */}
                        <img src={m.thumb} alt="" loading="lazy" className="block h-full w-full object-cover" />
                        {m.type === 'video' && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/24 text-lg text-white">
                                ▶
                            </div>
                        )}
                    </button>
                ))}
            </div>
            )}

            {/* Die Lightbox muss aus der Karte heraus. Die Karte traegt ein
                transform, fuer Hover und fuer die Layout-Animation beim
                Filtern, und innerhalb eines transformierten Vorfahren bezieht
                sich `position: fixed` auf diesen Vorfahren statt auf das
                Fenster. Ohne Portal landet das Bild irgendwo weit unten. */}
            <BodyPortal>
            <AnimatePresence>
                {aktuell && (
                    <motion.div
                        className="fixed inset-0 z-[2000] flex h-screen w-screen items-center justify-center bg-black/80 p-3 backdrop-blur-[6px] md:p-10"
                        onClick={() => setOpen(null)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                    >
                        <motion.div
                            onClick={(e: React.MouseEvent) => e.stopPropagation()}
                            className="flex max-h-full max-w-[min(1400px,100%)] flex-col items-center"
                            initial={{ scale: 0.96, y: 8 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.98, y: 4 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            /* Seitlich wischen statt Pfeile tippen. Die
                               Grenzen sind null, das Bild federt also zurueck
                               und laesst sich nicht wegziehen. Erst ab 70
                               Pixeln oder genug Schwung wird geblaettert,
                               sonst wechselt es schon beim Antippen. */
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.18}
                            dragMomentum={false}
                            onDragEnd={(_, info) => {
                                const weit = Math.abs(info.offset.x) > 70;
                                const schnell = Math.abs(info.velocity.x) > 320;
                                if (!weit && !schnell) return;
                                zeigen(info.offset.x < 0 ? 1 : -1);
                            }}
                        >
                            {aktuell.type === 'video' ? (
                                <VideoPlayer
                                    key={aktuell.src}
                                    src={aktuell.src}
                                    ton={aktuell.ton}
                                    poster={aktuell.thumb}
                                    maxHeight="calc(100dvh - 170px)"
                                />
                            ) : (
                                // eslint-disable-next-line @next/next/no-img-element -- plain img as before
                                <img
                                    key={aktuell.src}
                                    src={aktuell.src}
                                    alt={`${title}`}
                                    draggable={false}
                                    className="max-h-[calc(100dvh-170px)] max-w-full rounded-lg object-contain select-none"
                                />
                            )}

                        </motion.div>

                        {/* Die Zeile sitzt fest am unteren Rand des Fensters
                            und nicht unter dem Bild. Sonst wandert sie mit
                            jeder Bildhoehe, und man zielt bei jedem Wechsel
                            woanders hin. */}
                        <div
                            className="absolute bottom-[22px] left-1/2 flex -translate-x-1/2 flex-row items-center gap-4 text-white/92"
                            onClick={e => e.stopPropagation()}
                        >
                                <Button variant="ghost" aria-label="Vorheriges" onClick={() => zeigen(-1)} className={lightboxBtn}>
                                    <span>←</span>
                                </Button>
                                <div className="min-w-[70px] text-center text-sm">
                                    {(open ?? 0) + 1} / {anzahl}
                                </div>
                                <Button variant="ghost" aria-label="Naechstes" onClick={() => zeigen(1)} className={lightboxBtn}>
                                    <span>→</span>
                                </Button>
                        </div>

                        <Button
                            variant="ghost"
                            aria-label="Schliessen"
                            onClick={() => setOpen(null)}
                            className={cn(lightboxBtn, 'absolute top-4 right-4 text-xl')}
                        >
                            <span>✕</span>
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
            </BodyPortal>
        </>
    );
}
