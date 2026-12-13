'use client';

import React from 'react';
import { Tag } from '@/components/tag';
import { cn } from '@/lib/utils';
import { useInView } from 'react-intersection-observer';
import SectionHeading from './SectionHeading';

interface Publication {
    id: number;
    title: string;
    authors: string;
    venue: string;
    status: string;
    statusColor: string;
    date: string;
    tags: string[];
    url?: string;
    urlLabel?: string;
    // Angenommene Fassung mit IEEE-Hinweis (IEEE erlaubt sie auf der eigenen
    // Website). Ist sie gesetzt, bekommt die Karte sichtbare Links statt
    // eines unsichtbaren Links ueber die ganze Flaeche.
    pdf?: string;
}

const publications: Publication[] = [
    {
        id: 2,
        // Bewusst nicht der echte Titel. Beide Arbeiten laufen durch eine
        // anonyme Begutachtung, und ein Gutachter, der den Titel sucht,
        // darf hier nicht landen. Was hier steht, ist das Themenfeld: das
        // sagt, woran gearbeitet wird, ohne die Arbeit auffindbar zu
        // machen.
        title: 'How operators notice and understand robot errors',
        authors: 'Co-author, with the AIT Center for Technology Experience',
        venue: 'Submission in preparation, ACM CHI 2027, Pittsburgh',
        status: 'In preparation',
        statusColor: 'orange',
        date: '2026',
        tags: ['Human-Robot Interaction', 'Multimodal Feedback', 'User Study'],
    },
    {
        id: 3,
        title: 'How far perception can be pushed in extended reality',
        authors: 'Co-author, with the AIT Center for Technology Experience',
        venue: 'Submission in preparation, ACM CHI 2027, Pittsburgh',
        status: 'In preparation',
        statusColor: 'orange',
        date: '2026',
        tags: ['Extended Reality', 'Perception', 'Presence'],
    },
    {
        id: 1,
        title: 'MetaMove: Bare-Hand Mixed-Reality Teleoperation of a Collaborative Robot with a Distance-Based Speed-Scaling Safety Layer',
        authors: 'Elias Bitsch, Viktoriia Ovdiienko, Philip Stix, Alexandra Saliger, Nikolaus Angel, Horst Orsolits',
        venue: 'XR-SPro Workshop, IEEE ISMAR 2026 Adjunct Proceedings, Bari, Italy',
        status: 'Presented, 6 October 2026',
        statusColor: 'green',
        date: '2026',
        tags: ['Mixed Reality', 'Teleoperation', 'ROS 2', 'Hand Tracking', 'ISO/TS 15066'],
        url: 'https://sites.google.com/view/xr-spro2026/',
        urlLabel: 'Workshop',
        pdf: '/papers/MetaMove_XR-SPro_2026.pdf',
    },
];

const appearances: Publication[] = [
    {
        id: 99,
        title: 'MetaMove: Bare-Hand Mixed-Reality Teleoperation of a Collaborative Robot with a Distance-Based Speed-Scaling Safety Layer',
        authors: 'Elias Bitsch, Viktoriia Ovdiienko, Philip Stix, Alexandra Saliger, Nikolaus Angel, Horst Orsolits',
        venue: 'Hands-on demo session, XR-SPro Workshop at IEEE ISMAR 2026, Bari, Italy',
        status: 'Presented, 6 October 2026',
        statusColor: 'blue',
        date: '2026',
        tags: ['Mixed Reality', 'Teleoperation', 'Live Demo'],
    },
    {
        id: 101,
        title: 'Human-Robot Interaction for Casting Parts and Defect Annotation',
        authors: 'Elias Bitsch',
        venue: 'Applied AI Conference (AAIC), joint AIT and Fraunhofer session',
        status: 'Presented, 24 September 2026',
        statusColor: 'blue',
        date: '2026',
        tags: ['Human-Robot Interaction', 'Tangible Interfaces', 'Defect Annotation'],
    },
    {
        id: 98,
        title: 'Theresian Tactical Holodeck: augmented reality for tactical training',
        authors: 'Elias Bitsch',
        venue: 'Lange Nacht der Forschung, AIT and the Theresian Military Academy',
        status: 'Presented, 24 April 2026',
        statusColor: 'blue',
        date: '2026',
        tags: ['Augmented Reality', 'Training', 'Public engagement'],
    },
    {
        id: 100,
        title: 'FlexiStylus: marking defects directly on a physical casting',
        authors: 'Elias Bitsch',
        venue: 'SALZ 2026, innovation festival of the University of Salzburg',
        status: 'Presented, March 2026',
        statusColor: 'blue',
        date: '2026',
        tags: ['Human-Robot Interaction', 'Tangible Interfaces', 'Public engagement'],
    },
];

// Former Chakra Tag colour schemes (subtle variant, dark mode): <scheme>.200
// text on <scheme>.200 at 16 % opacity.
const statusClass: Record<string, string> = {
    orange: 'bg-[rgba(251,211,141,0.16)] text-[#FBD38D]',
    green: 'bg-[rgba(154,230,180,0.16)] text-[#9AE6B4]',
    blue: 'bg-[rgba(144,205,244,0.16)] text-[#90CDF4]',
};

// Chakra Link transition (common properties, 150 ms, ease-out)
const linkTransition = 'transition-[background-color,border-color,color,fill,stroke,opacity,box-shadow,transform] duration-150 ease-out';

const PublicationCard: React.FC<{ publication: Publication }> = ({ publication }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    const card = (
        <div ref={ref} className={`card lift w-full rounded-lg bg-gray-800 p-5 shadow-lg ${inView ? 'animate' : ''}`}>
            <div className="mb-3 flex flex-col items-stretch gap-2">
                <div className="flex flex-row items-start justify-between gap-3">
                    <div className="text-base leading-[1.375] font-bold tracking-[-0.01em] text-white md:text-xl">
                        {publication.title}
                    </div>
                    <div className="shrink-0 text-sm font-medium text-gray-500">{publication.date}</div>
                </div>
                <div className="mt-1 text-sm font-normal text-gray-400">
                    {publication.authors.split(/(Elias Bitsch)/).map((teil, i) =>
                        teil === 'Elias Bitsch'
                            ? <span key={i} className="font-semibold text-gray-200">{teil}</span>
                            : teil
                    )}
                </div>
                <div className="mt-2 flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-3">
                    <Tag className={cn('shrink-0 rounded-full text-xs', statusClass[publication.statusColor])}>
                        {publication.status}
                    </Tag>
                    <div className="text-sm font-medium text-[#93A5FA] md:text-base">{publication.venue}</div>
                </div>
            </div>
            <div className="mt-3">
                <ul className="flex list-none flex-wrap gap-2 p-0">
                    {publication.tags.map(tag => (
                        <Tag
                            key={tag}
                            className="rounded-full bg-transparent text-sm text-[rgba(226,232,240,0.8)] shadow-[inset_0_0_0_1px_rgba(226,232,240,0.8)]"
                        >
                            {tag}
                        </Tag>
                    ))}
                </ul>
            </div>
            {publication.pdf && (
                <div className="mt-4 flex flex-row items-center gap-3">
                    <a
                        href={publication.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn('rounded-full bg-brand px-3 py-1 text-sm font-semibold text-white hover:bg-[#2F48C8]', linkTransition)}
                    >
                        PDF
                    </a>
                    {publication.url && (
                        <a
                            href={publication.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn('rounded-full border border-solid border-gray-500 px-3 py-1 text-sm font-semibold text-gray-200 hover:border-gray-300', linkTransition)}
                        >
                            {publication.urlLabel ?? 'Link'}
                        </a>
                    )}
                </div>
            )}
        </div>
    );

    if (publication.pdf) return card;

    return publication.url ? (
        <a href={publication.url} target="_blank" rel="noopener noreferrer">
            {card}
        </a>
    ) : (
        card
    );
};

export default function Publications() {
    return (
        <div className="min-h-screen p-5 pt-24 md:pt-28">
            <div className="mx-auto w-full max-w-[800px] text-left xl:max-w-[1200px]">
                <SectionHeading>Publications &amp; demonstrations</SectionHeading>
                <div className="mt-3 mb-8 text-base text-gray-400">
                    ORCID{' '}
                    <a
                        href="https://orcid.org/0009-0007-4777-554X"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn('text-brand hover:underline', linkTransition)}
                    >
                        0009-0007-4777-554X
                    </a>
                </div>

                {/* Beide Bloecke tragen dieselbe Ueberschriftenebene. Vorher
                    stand der Auftritt unter "Publications" und las sich damit
                    wie eine Unterkategorie davon. */}
                <div className="mb-4 text-xl font-bold text-white">Papers</div>
                <div className="flex flex-col items-stretch gap-5">
                    {publications.map(publication => (
                        <PublicationCard key={publication.id} publication={publication} />
                    ))}
                </div>

                {/* Kein "Talks": gehalten wurde nie ein Vortrag, gezeigt wurde
                    jeweils ein laufendes System vor Publikum. */}
                <div className="mt-12 mb-4 text-xl font-bold text-white">Public demonstrations</div>
                <div className="flex flex-col items-stretch gap-5">
                    {appearances.map(item => (
                        <PublicationCard key={item.id} publication={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}
