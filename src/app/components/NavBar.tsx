'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Same paths as the former Chakra HamburgerIcon and CloseIcon.
const HamburgerIcon = () => (
    <svg viewBox="0 0 24 24" className="inline-block size-4 shrink-0 align-middle" aria-hidden focusable="false">
        <path
            fill="currentColor"
            d="M 3 5 A 1.0001 1.0001 0 1 0 3 7 L 21 7 A 1.0001 1.0001 0 1 0 21 5 L 3 5 z M 3 11 A 1.0001 1.0001 0 1 0 3 13 L 21 13 A 1.0001 1.0001 0 1 0 21 11 L 3 11 z M 3 17 A 1.0001 1.0001 0 1 0 3 19 L 21 19 A 1.0001 1.0001 0 1 0 21 17 L 3 17 z"
        />
    </svg>
);

const CloseIcon = () => (
    <svg viewBox="0 0 24 24" className="inline-block size-4 shrink-0 align-middle" aria-hidden focusable="false">
        <path
            fill="currentColor"
            d="M.439,21.44a1.5,1.5,0,0,0,2.122,2.121L11.823,14.3a.25.25,0,0,1,.354,0l9.262,9.263a1.5,1.5,0,1,0,2.122-2.121L14.3,12.177a.25.25,0,0,1,0-.354l9.263-9.262A1.5,1.5,0,0,0,21.439.44L12.177,9.7a.25.25,0,0,1-.354,0L2.561.44A1.5,1.5,0,0,0,.439,2.561L9.7,11.823a.25.25,0,0,1,0,.354Z"
        />
    </svg>
);

const links = [
    { href: '/', label: 'Home' },
    { href: '/#publications', label: 'Publications' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#skillset', label: 'Skillset' },
    { href: '/#about', label: 'About' },
    { href: '/#contact', label: 'Contact' },
];

// The mobile menu highlighted entries with these keys before the port
// (several pointed at '/home', which never matches). Kept as it was.
const mobileActiveKey: Record<string, string> = {
    '/': '/home',
    '/#publications': '/home',
    '/#projects': '/#projects',
    '/#skillset': '/#skillset',
    '/#about': '/home',
    '/#contact': '/home',
};

const itemClass = (active: boolean) =>
    cn(
        'rounded-md transition-[background-color,color] duration-200 ease-in-out hover:bg-gray-700 hover:text-white',
        active ? 'bg-gray-700 text-white' : 'bg-transparent text-gray-300'
    );

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const onToggle = () => setIsOpen((o) => !o);
    const onClose = useCallback(() => setIsOpen(false), []);
    const pathname = usePathname();
    const menuRef = useRef(null);

    const [activeSection, setActiveSection] = useState('/');

    // Die Leiste folgt dem Scroll: der Abschnitt, der dem oberen Rand am
    // naechsten ist und noch sichtbar ist, gilt als aktiv. Ein reiner
    // IntersectionObserver-Vergleich reicht nicht, weil bei unterschiedlich
    // hohen Abschnitten mehrere gleichzeitig sichtbar sind.
    useEffect(() => {
        if (pathname !== '/') return;

        const ids = ['home', 'publications', 'projects', 'skillset', 'about', 'contact'];
        let frame = 0;

        const update = () => {
            frame = 0;
            // Der letzte Abschnitt, dessen Oberkante schon im oberen Drittel
            // angekommen ist. Toleranter als eine feste Linie, weil zwischen
            // den Abschnitten Abstaende liegen.
            const line = window.innerHeight * 0.35;
            let current = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (!el) continue;
                if (el.getBoundingClientRect().top - line <= 1) current = id;
                else break;
            }
            const atBottom =
                window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
            if (atBottom) current = ids[ids.length - 1];
            setActiveSection(current === 'home' ? '/' : '/#' + current);
        };

        const onScroll = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [pathname]);

    const isActive = (href: string) =>
        pathname === '/' ? activeSection === href : pathname === href;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent): void => {
            if (menuRef.current && !(menuRef.current as HTMLElement).contains(event.target as Node)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    return (
        <div
            ref={menuRef}
            className="fixed top-0 right-0 left-0 z-10 px-6 py-4 text-white shadow-[0_5px_15px_rgba(0,0,0,0.2)] backdrop-blur-[5px] backdrop-saturate-[1.8]"
            style={{ backgroundColor: 'rgba(26, 32, 44, 0.8)' }}
        >
            <div className="flex items-center justify-between">
                <Button
                    aria-label="Toggle Menu"
                    variant="ghost"
                    onClick={onToggle}
                    className="ml-auto size-10 rounded-[0.7rem] bg-white/8 p-0 text-base text-white hover:bg-white/16 hover:text-white md:hidden dark:hover:bg-white/16"
                >
                    {isOpen ? <CloseIcon /> : <HamburgerIcon />}
                </Button>

                <div className="hidden w-full items-center justify-center text-lg md:flex">
                    {links.map(({ href, label }) => (
                        <Link key={href} href={href}>
                            <p className={cn('mx-2 px-4 py-2', itemClass(isActive(href)))}>{label}</p>
                        </Link>
                    ))}
                </div>
            </div>

            {isOpen && (
                <div className="sticky top-full z-10 mx-0 py-4 md:hidden">
                    <div className="flex flex-col items-stretch gap-2 text-2xl">
                        {links.map(({ href, label }) => (
                            <Link key={href} href={href}>
                                <p className={cn('w-full px-4 py-1', itemClass(isActive(mobileActiveKey[href])))}>
                                    {label}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NavBar;
