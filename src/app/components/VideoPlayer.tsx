'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Former Chakra IconButton, size sm, variant ghost, white on dark video.
const ctrl = 'size-8 min-w-8 rounded-md p-0 text-sm font-semibold text-white hover:bg-white/16 hover:text-white dark:hover:bg-white/16';

/*
  Kleiner Videospieler fuer die Lightbox.

  Bewusst nicht die Bedienelemente des Browsers: die sehen auf jedem
  System anders aus, sind auf dem Handy riesig und koennen nicht
  gehalten werden fuer doppelte Geschwindigkeit.

  Was er kann: tippen zum Anhalten, ziehen an der Leiste, zehn Sekunden
  vor und zurueck, und gedrueckt halten fuer doppelte Geschwindigkeit,
  so wie man es von YouTube kennt.

  Zum Startproblem: `preload="none"` und `autoPlay` zusammen sind ein
  Widerspruch. Ohne geladene Daten hat der Browser nichts zum Abspielen,
  und je nach Geraet startet er dann gar nicht. Hier wird geladen, sobald
  das Video sichtbar ist, und der Startversuch wiederholt, wenn die
  Daten da sind.
*/

const Z = (s: number) => {
    if (!isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

export default function VideoPlayer({
    src,
    poster,
    maxHeight,
    ton = false,
}: {
    src: string;
    poster?: string;
    maxHeight?: string;
    ton?: boolean;
}) {
    const v = useRef<HTMLVideoElement>(null);
    const [laeuft, setLaeuft] = useState(false);
    const [zeit, setZeit] = useState(0);
    const [dauer, setDauer] = useState(0);
    const [schnell, setSchnell] = useState(false);
    const [stumm, setStumm] = useState(true);
    const haltenTimer = useRef<number | null>(null);
    const gehalten = useRef(false);

    // Startversuch, sobald genug geladen ist. Scheitert er, bleibt das
    // Video stehen und zeigt seine Schaltflaeche, statt schwarz zu sein.
    useEffect(() => {
        const el = v.current;
        if (!el) return;
        // Mit Ton zuerst versuchen: die Lightbox wurde ja angeklickt.
        // Verweigert der Browser das (Safari am iPhone tut es oft), stumm
        // starten und den Lautsprecher-Knopf zeigen, statt gar nicht.
        const stummStarten = () => {
            el.muted = true;
            setStumm(true);
            el.play().then(() => setLaeuft(true)).catch(() => setLaeuft(false));
        };
        const starten = () => {
            if (!ton) return stummStarten();
            el.muted = false;
            el.play()
                .then(() => {
                    setLaeuft(true);
                    setStumm(false);
                })
                .catch(stummStarten);
        };
        if (el.readyState >= 2) starten();
        else el.addEventListener('loadeddata', starten, { once: true });
        return () => el.removeEventListener('loadeddata', starten);
    }, [src, ton]);

    const tonUmschalten = useCallback(() => {
        const el = v.current;
        if (!el) return;
        el.muted = !el.muted;
        setStumm(el.muted);
        if (el.paused) el.play().then(() => setLaeuft(true)).catch(() => undefined);
    }, []);

    const springen = useCallback((s: number) => {
        const el = v.current;
        if (!el) return;
        el.currentTime = Math.min(Math.max(0, el.currentTime + s), el.duration || 0);
    }, []);

    const umschalten = useCallback(() => {
        const el = v.current;
        if (!el) return;
        if (el.paused) el.play().then(() => setLaeuft(true)).catch(() => undefined);
        else {
            el.pause();
            setLaeuft(false);
        }
    }, []);

    // Halten fuer doppelte Geschwindigkeit
    const runter = () => {
        gehalten.current = false;
        haltenTimer.current = window.setTimeout(() => {
            gehalten.current = true;
            if (v.current) v.current.playbackRate = 2;
            setSchnell(true);
        }, 350);
    };
    const hoch = () => {
        if (haltenTimer.current) window.clearTimeout(haltenTimer.current);
        if (gehalten.current) {
            if (v.current) v.current.playbackRate = 1;
            setSchnell(false);
        } else {
            umschalten();
        }
        gehalten.current = false;
    };

    const fortschritt = dauer ? (zeit / dauer) * 100 : 0;

    return (
        <div className="relative max-w-full" onClick={e => e.stopPropagation()}>
            <video
                ref={v}
                src={src}
                poster={poster}
                loop
                muted
                playsInline
                preload="auto"
                onTimeUpdate={(e: React.SyntheticEvent<HTMLVideoElement>) => setZeit(e.currentTarget.currentTime)}
                onLoadedMetadata={(e: React.SyntheticEvent<HTMLVideoElement>) => setDauer(e.currentTarget.duration)}
                onPlay={() => setLaeuft(true)}
                onPause={() => setLaeuft(false)}
                onPointerDown={runter}
                onPointerUp={hoch}
                onPointerLeave={() => {
                    if (haltenTimer.current) window.clearTimeout(haltenTimer.current);
                    if (gehalten.current && v.current) {
                        v.current.playbackRate = 1;
                        setSchnell(false);
                        gehalten.current = false;
                    }
                }}
                className="block max-w-full cursor-pointer touch-manipulation rounded-lg"
                style={{ maxHeight }}
            />

            {schnell && (
                <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-black/64 px-3 py-1 text-sm font-bold text-white">
                    2x
                </div>
            )}

            {/* Grosse Schaltflaeche, wenn das Video steht. Sonst weiss
                niemand, ob es kaputt ist oder nur pausiert. */}
            {!laeuft && (
                <div
                    className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/64 text-[26px] text-white"
                    onClick={umschalten}
                >
                    ▶
                </div>
            )}

            <div className="absolute right-0 bottom-0 left-0 flex flex-row items-center gap-3 rounded-b-lg bg-linear-to-t from-black/80 to-transparent px-3 py-2">
                <Button variant="ghost" aria-label={laeuft ? 'Pause' : 'Abspielen'} onClick={umschalten} className={ctrl}>
                    <span>{laeuft ? '❚❚' : '▶'}</span>
                </Button>
                <Button variant="ghost" aria-label="Zehn Sekunden zurueck" onClick={() => springen(-10)} className={cn(ctrl, 'text-xs')}>
                    <span>-10</span>
                </Button>
                <Button variant="ghost" aria-label="Zehn Sekunden vor" onClick={() => springen(10)} className={cn(ctrl, 'text-xs')}>
                    <span>+10</span>
                </Button>
                {ton && (
                    <Button variant="ghost" aria-label={stumm ? 'Sound on' : 'Sound off'} onClick={tonUmschalten} className={ctrl}>
                        <span>{stumm ? '🔇' : '🔊'}</span>
                    </Button>
                )}
                <div className="min-w-[72px] text-xs text-white tabular-nums">
                    {Z(zeit)} / {Z(dauer)}
                </div>
                <input
                    type="range"
                    min={0}
                    max={dauer || 0}
                    step={0.05}
                    value={zeit}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const el = v.current;
                        if (el) el.currentTime = Number(e.target.value);
                        setZeit(Number(e.target.value));
                    }}
                    className="h-1 flex-1 cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-[13px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-[13px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                    style={{ background: `linear-gradient(to right, #3C5AF0 ${fortschritt}%, rgba(255,255,255,0.35) 0%)` }}
                />
            </div>
        </div>
    );
}
