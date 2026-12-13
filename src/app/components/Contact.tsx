'use client';

import React from 'react';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';
import { MdOutlineMailOutline } from 'react-icons/md';
import { SiOrcid } from 'react-icons/si';
import SectionHeading from './SectionHeading';

interface Channel {
    id: string;
    label: string;
    value: string;
    href: string;
    icon: React.ElementType;
    external: boolean;
}

const channels: Channel[] = [
    {
        id: 'mail',
        label: 'Email',
        value: 'eliasbitsch@hotmail.com',
        href: 'mailto:eliasbitsch@hotmail.com',
        icon: MdOutlineMailOutline,
        external: false,
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'elias-bitsch',
        href: 'https://www.linkedin.com/in/elias-bitsch-a1b617239/',
        icon: FaLinkedin,
        external: true,
    },
    {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/eliasbitsch',
        href: 'https://github.com/eliasbitsch',
        icon: FaGithub,
        external: true,
    },
    {
        id: 'orcid',
        label: 'ORCID',
        value: '0009-0007-4777-554X',
        href: 'https://orcid.org/0009-0007-4777-554X',
        icon: SiOrcid,
        external: true,
    },
    {
        id: 'cv',
        label: 'Curriculum Vitae',
        value: 'Download PDF',
        href: '/assets/CV_Elias_Bitsch.pdf',
        icon: FaFileAlt,
        external: true,
    },
];

const ChannelCard: React.FC<{ channel: Channel }> = ({ channel }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    return (
        <a
            ref={ref}
            href={channel.href}
            {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="cursor-pointer outline-none"
        >
            <div className={`card lift h-full rounded-lg bg-gray-800 p-5 shadow-lg ${inView ? 'animate' : ''}`}>
                <div className="flex items-center gap-4">
                    <channel.icon className="size-6 shrink-0 text-brand" aria-hidden focusable="false" />
                    <div className="flex flex-col items-start">
                        <div className="text-sm text-gray-400">{channel.label}</div>
                        <div className="text-base font-semibold text-white">{channel.value}</div>
                    </div>
                </div>
            </div>
        </a>
    );
};

export default function Contact() {
    return (
        <div className="min-h-screen p-5 pt-24 pb-16 md:pt-28 md:pb-20">
            <div className="mx-auto w-full max-w-[800px] text-left xl:max-w-[1200px]">
                <SectionHeading>Contact</SectionHeading>
                <div className="mt-3 mb-6 max-w-[640px] text-base text-gray-400">
                    Happy to talk about mixed reality for human-robot collaboration, user studies,
                    or a possible collaboration. Email is the fastest way to reach me.
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {channels.map(channel => (
                        <ChannelCard key={channel.id} channel={channel} />
                    ))}
                </div>
            </div>
        </div>
    );
}
