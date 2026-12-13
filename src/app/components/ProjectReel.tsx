'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Tag } from '@/components/tag';
import { cn } from '@/lib/utils';
import type { IconType } from 'react-icons';
import type { MediaItem } from './Gallery';
import SwipeHint from './SwipeHint';

/*
  Handy-Ansicht der Projekte: eine Bildschirmseite pro Projekt.

  Senkrecht wird von Projekt zu Projekt gewischt, waagrecht innerhalb
  eines Projekts durch seine Medien. Beides laeuft ueber CSS scroll-snap
  und damit ueber den Bildlauf des Browsers, nicht ueber eigene
  Wischerkennung. Das ist der Grund, warum es sich richtig anfuehlt:
  Schwung, Abbremsen und Gummiband kommen vom System und nicht aus
  nachgebautem JavaScript, das auf jedem Geraet anders aussieht.

  Die Videos laufen nur auf der Seite, die gerade zu sehen ist. Acht
  Videos gleichzeitig abzuspielen laesst jedes Telefon heiss werden.
*/

export type ReelProject = {
    title: string;
    description: string;
    imageUrl: string;
    videoUrl?: string;
    /* Ganzes Video mit Ton: der Knopf auf der ersten Seite tauscht die
       stumme Schleife dagegen aus. */
    fullVideoUrl?: string;
    tags: string[];
    icon: IconType;
    links?: { label: string; href: string }[];
};

function Seite({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div
            // Ohne snap-always rutscht ein schneller Wisch ueber mehrere Seiten.
            // Reels laesst pro Wisch genau eine weiterspringen.
            className={cn(
                'relative flex h-full w-full min-w-full shrink-0 snap-start snap-always items-center justify-center',
                className
            )}
        >
            {children}
        </div>
    );
}

function Projekt({ projekt, medien: alle, erstes }: { projekt: ReelProject; medien: MediaItem[]; erstes: boolean }) {
    // Dasselbe wie im Raster: stammt das Kartenbild aus der Galerie, darf
    // es nicht ein zweites Mal als eigene Seite auftauchen. Das hatte ich
    // hier vergessen, ein Test hat es gefunden.
    const medien = alle.filter(m => m.src !== projekt.imageUrl);
    const spur = useRef<HTMLDivElement>(null);
    const [seite, setSeite] = useState(0);
    const [sichtbar, setSichtbar] = useState(false);
    // Welche Seite gerade mit Ton laeuft. Nur eine, und nur auf Wunsch.
    const [laut, setLaut] = useState<string | null>(null);
    const wurzel = useRef<HTMLDivElement>(null);

    // Nur das Projekt, das gerade auf dem Schirm ist, spielt Videos ab.
    useEffect(() => {
        const el = wurzel.current;
        if (!el) return;
        // Nicht ueber den Anteil des Panels gehen: auf einem kleinen
        // Schirm ist ein bildschirmhohes Panel nie zu 55 Prozent zu
        // sehen, und dann lief das Video nie an. Der Test hat das auf
        // dem iPhone SE gefunden, auf dem 12 Pro lief es zufaellig.
        // Stattdessen: sichtbar heisst, das Panel reicht in das mittlere
        // Drittel des Fensters.
        const beobachter = new IntersectionObserver(
            ([e]) => setSichtbar(e.isIntersecting),
            { threshold: 0, rootMargin: '-33% 0px -33% 0px' },
        );
        beobachter.observe(el);
        return () => beobachter.disconnect();
    }, []);

    // Aktueller Stand fuer verspaetete play()-Fehler: wurde inzwischen
    // weitergewischt, darf das alte Video nicht neu laden und anlaufen.
    const aktiv = useRef({ sichtbar, seite });
    useEffect(() => {
        aktiv.current = { sichtbar, seite };
    }, [sichtbar, seite]);

    useEffect(() => {
        const el = wurzel.current;
        if (!el) return;
        const nochDran = (i: number) => aktiv.current.sichtbar && aktiv.current.seite === i;
        // Nicht die Videos durchzaehlen: zwischen ihnen liegen Bilder,
        // und dann stimmt die laufende Nummer nicht mehr mit der Seite
        // ueberein. Jedes Video traegt deshalb seine Seitennummer selbst.
        el.querySelectorAll('video').forEach(v => {
            const i = Number((v as HTMLVideoElement).dataset.seite);
            if (sichtbar && i === seite) {
                // play() selbst stoesst das Laden an. Auf loadeddata zu
                // warten, bevor man play() ruft, ist bei preload="none" eine
                // Sackgasse: es laedt ja nichts, solange niemand abspielen
                // will. Also immer zuerst play(), und nur wenn das scheitert,
                // nach dem Laden noch einmal versuchen.
                v.play().catch(() => {
                    if (!nochDran(i)) return;
                    v.addEventListener(
                        'loadeddata',
                        () => {
                            if (nochDran(i)) v.play().catch(() => undefined);
                        },
                        { once: true },
                    );
                    v.load();
                });
            } else {
                v.pause();
            }
        });
    }, [sichtbar, seite]);

    const beiBildlauf = () => {
        const el = spur.current;
        if (!el) return;
        setSeite(Math.round(el.scrollLeft / el.clientWidth));
    };

    return (
        <div ref={wurzel} className="relative flex min-h-[calc(100svh-88px)] flex-col bg-gray-900">
            {/* Nur die Medien wischen. Der Beschreibungstext steht fest
                darunter: wer liest, soll nicht erst zurueckwischen
                muessen, um zu sehen, worum es geht. */}
            {/* Feste Hoehe statt Prozent. Ein Prozentwert greift hier ins
                Leere, weil der Rahmen nur eine Mindesthoehe hat und damit
                keine feste Bezugshoehe: die Flaeche wurde so hoch wie ihr
                Inhalt, und das Bild klebte oben mit Schwarz darunter. */}
            <div className="relative h-[46svh] min-h-[260px] shrink-0 bg-black">
                <div
                    ref={spur}
                    onScroll={beiBildlauf}
                    className="flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden"
                >
                    {[null as MediaItem | null, ...medien].map((m, i) => {
                        const vorschau = m ? m.thumb : projekt.imageUrl;
                        const istVideo = m ? m.type === 'video' : !!projekt.videoUrl;
                        return (
                            <Seite key={m ? m.src : 'hero'} className="bg-black">
                                {/* Weichgezeichnete Kopie statt schwarzer
                                    Balken: die Aufnahmen sind breit, der
                                    Schirm ist hochkant.

                                    Nur hinter der Seite, die gerade zu sehen
                                    ist. Vorher lag hinter jeder Seite jedes
                                    Projekts eine, das waren achtundachtzig
                                    weichgezeichnete Ebenen auf einer Seite,
                                    und die kosten bei jedem Scrollbild
                                    Rechenzeit. Genau daher kam das Ruckeln. */}
                                {Math.abs(i - seite) <= 1 && (
                                    <div
                                        className="absolute inset-0 bg-cover bg-center [filter:blur(26px)_brightness(0.4)] [transform:scale(1.15)]"
                                        style={{ backgroundImage: 'url(' + vorschau + ')' }}
                                    />
                                )}
                                {istVideo ? (
                                    <video
                                        data-seite={i}
                                        src={m ? m.src : projekt.videoUrl}
                                        muted
                                        loop
                                        playsInline
                                        preload="none"
                                        poster={vorschau}
                                        className="relative h-full w-full bg-contain bg-center bg-no-repeat object-contain"
                                        /* Standbild auch als Hintergrund: ein
                                           Video ohne Daten ist durchsichtig,
                                           und darunter blitzte bisher Schwarz
                                           durch. Das war das Flackern beim
                                           ersten Abspielen. */
                                        style={{ backgroundImage: `url(${vorschau})` }}
                                    />
                                ) : (
                                    // eslint-disable-next-line @next/next/no-img-element -- plain img as before
                                    <img
                                        src={m ? m.src : projekt.imageUrl}
                                        alt={projekt.title}
                                        loading={i === 0 ? undefined : 'lazy'}
                                        className="relative h-full w-full object-contain"
                                    />
                                )}
                                {istVideo && (m ? m.ton : !!projekt.fullVideoUrl) && (() => {
                                    const schluessel = m ? m.src : 'hero';
                                    const an = laut === schluessel;
                                    return (
                                        <button
                                            type="button"
                                            aria-label={an ? 'Sound off' : 'Sound on'}
                                            className="absolute right-3 bottom-3.5 z-[2] rounded-full bg-black/64 px-3 py-1.5 text-sm text-white"
                                            onClick={(e: React.MouseEvent<HTMLElement>) => {
                                                e.stopPropagation();
                                                const vid = e.currentTarget.parentElement?.querySelector('video');
                                                setLaut(an ? null : schluessel);
                                                if (!vid) return;
                                                // Erste Seite: beim ersten Einschalten von der stummen
                                                // Schleife auf das ganze Video wechseln, von vorne.
                                                if (!m && projekt.fullVideoUrl && !an && !vid.src.endsWith(projekt.fullVideoUrl)) {
                                                    vid.src = projekt.fullVideoUrl;
                                                    vid.currentTime = 0;
                                                }
                                                vid.muted = an;
                                                vid.play().catch(() => undefined);
                                            }}
                                        >
                                            {an ? '🔊 Sound off' : '🔇 Sound on'}
                                        </button>
                                    );
                                })()}
                            </Seite>
                        );
                    })}
                </div>

                {/* Zaehler immer oben rechts im Medienbereich */}
                {medien.length > 0 && (
                    <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-black/64 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-[6px]">
                        {seite + 1} / {medien.length + 1}
                    </div>
                )}

                <SwipeHint aktiv={erstes && sichtbar && seite === 0 && medien.length > 0} />
            </div>

            <div className="flex flex-1 flex-col justify-center px-5 pt-4 pb-6">
                <div className="mb-2 flex flex-row items-center gap-3">
                    <projekt.icon className="size-[1.1em] text-brand" />
                    <div className="text-2xl leading-[1.2] font-bold text-white">{projekt.title}</div>
                </div>
                <div className="text-sm leading-[1.6] text-gray-300">{projekt.description}</div>
                <div className="mt-3">
                    <ul className="flex list-none flex-wrap gap-2 p-0">
                        {projekt.tags.map(tag => (
                            <li key={tag} className="flex items-start">
                                <Tag size="sm" className="rounded-full bg-gray-700 text-gray-100">
                                    {tag}
                                </Tag>
                            </li>
                        ))}
                    </ul>
                </div>
                {projekt.links && projekt.links.length > 0 && (
                    <div className="mt-3">
                        <ul className="flex list-none flex-wrap gap-2 p-0">
                            {projekt.links.map(l => (
                                <li key={l.href} className="flex items-start">
                                    <a
                                        href={l.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-full border border-gray-500 px-3 py-1 text-sm text-gray-200 transition-[background-color,border-color,color] duration-150 ease-out hover:bg-gray-600"
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ProjectReel({
    projects,
    galleries,
}: {
    projects: ReelProject[];
    galleries: Record<string, MediaItem[]>;
}) {
    return (
        // Kein eigener Bildlaufbereich. Die Seiten haengen im Fluss der
        // Seite, gerastert wird ueber `scroll-snap-type` am html-Element,
        // das nur auf schmalen Schirmen gesetzt ist. Ein verschachtelter
        // Bildlauf richtet sich nie am Fenster aus: man sieht dann immer
        // ein halbes Projekt und darueber den Rest der Filterleiste.
        <div className="-mx-5 mt-6 block md:hidden">
            {projects.map((p, i) => (
                <Projekt
                    key={p.title}
                    projekt={p}
                    medien={galleries[p.title] ?? []}
                    erstes={i === 0}
                />
            ))}
        </div>
    );
}
