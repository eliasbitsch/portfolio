'use client';

import React, { useState } from 'react';
import { Tag } from '@/components/tag';
import { useInView } from 'react-intersection-observer';
import { FaReact, FaBriefcase, FaGraduationCap, FaCertificate, FaAtom, FaHandsHelping, FaLinkedin } from 'react-icons/fa'; // Importing the React icon
import { SiDassaultsystemes, SiNasa } from 'react-icons/si';
import { PiCertificateLight } from "react-icons/pi";
import SectionHeading from '../components/SectionHeading';


// Example skills data with custom information
const skillsData = [
    {
        id: 8,
        category: 'Education',
        name: 'FH Technikum Wien',
        description: 'Master: Robotics Engineering',
        logo: '/logos/technikum-wien.svg',
        text: 'Specialising in robot learning and mixed reality for human-robot collaboration, building on MetaMove, a bare-hand teleoperation system for an ABB GoFa cobot presented at the XR-SPro workshop at IEEE ISMAR 2026.',
        date: '2025 - Present',
        tags: ['Robot Learning', 'Mixed Reality', 'Human-Robot Interaction', 'ROS 2', 'Unity'],
        url: 'https://www.technikum-wien.at/'
    },
    {
        id: 1,
        category: 'Education',
        name: 'FH Technikum Wien',
        description: 'Bachelor: Mechatronics and Robotics',
        logo: '/logos/technikum-wien.svg',
        text: 'Developed expertise in robotics and software engineering, using languages like C++ and Python, and tools such as ROS and OpenCV. Gained skills in hardware design and cybersecurity. Led a Sumo Bot Competition team and served as a technical guide during university open days, demonstrating both my technical prowess and leadership abilities.',
        date: '2023 - 2025',
        tags: ['Robotics', 'Software Development', 'C++', 'Machine Learning', 'Python'],
        url: 'https://www.technikum-wien.at/'
    },
    {
        id: 9,
        category: 'Career',
        name: 'AIT Austrian Institute of Technology',
        description: 'Technical Assistant, Center for Technology Experience',
        logo: '/logos/ait.svg',
        text: 'Research and prototyping in human-robot interaction. Building interactive systems and evaluating them with users in industrial settings. The work spans mixed reality, tangible interfaces and touch-based supervision, from concept and hardware through study design to analysis. Project details on request.',
        date: 'August 2025 - Present',
        tags: ['Mixed Reality', 'Human-Robot Interaction', 'User Studies', 'ROS 2', 'Unity'],
        url: 'https://www.ait.ac.at/'
    },
    {
        id: 10,
        category: 'Career',
        name: 'Internship at Elektrobit Austria',
        logo: '/logos/elektrobit.png',
        description: 'Software Developer',
        text: 'Designed and implemented an extension of the SOME/IP protocol that carries and honours quality-of-service parameters in distributed AUTOSAR Classic systems, so that services are discovered and prioritised across ECUs. Deployed on automotive test hardware and tested successfully.',
        date: 'February - June 2025',
        tags: ['AUTOSAR', 'SOME/IP', 'C++', 'Automotive'],
        url: 'https://www.elektrobit.com/'
    },
    {
        id: 4,
        category: 'Career',
        name: 'Civil Service',
        logo: '/logos/diakonie.svg',
        description: 'Diakonie',
        text: 'Worked as a social worker, helping people in need and supporting them in their daily lives. Developed strong communication and interpersonal skills, as well as the ability to work under pressure and in a team.',
        date: '2021 - 2022',
        tags: ['Social Work', 'Communication', 'Teamwork'],
        url: 'https://www.diakonie.at/unsere-angebote-und-einrichtungen/diakoniezentrum-gols-altenwohn-und-pflegeheim',
    },
    {
        id: 5,
        category: 'Career',
        name: 'Internship at Mars Inc.',
        logo: '/logos/mars.svg',
        description: 'Servicing and Maintenance Technician',
        text: 'Worked as a technician, maintaining SCARA robots, including servicing SCARA robots and welding robotic parts like a robotic gripper from an articulated arm robot.',
        date: 'August 2018 & August 2019',
        tags: ['Scara-Robots', 'Welding', 'Servicing'],
        url: 'https://aut.mars.com/'
    },
    {
        id: 2,
        category: 'Education',
        name: 'HTL Eisenstadt ',
        logo: '/logos/htl-eisenstadt.svg',
        description: 'Mechatronics',
        text: 'Developed a strong foundation in mechatronics and robotics, learning to design and build robots, program microcontrollers, and use machine learning algorithms. Led a team to victory in the RoboCup Junior Austria competition, demonstrating my technical skills and ability to work in a team.',
        date: '2016 - 2021',
        tags: ['Robotics', 'Microcontrollers', 'PLC-Programming'],
        url: 'https://www.htleisenstadt.at/'
    },
    {
        id: 3,
        category: 'Education',
        name: 'Gymnasium Neusiedl am See',
        logo: '/logos/gymnasium-neusiedl.png',
        description: 'High School',
        text: 'Developed a strong foundation in mathematics and physics, which laid the groundwork for my future studies in mechatronics and robotics. Learned how to design and build robots, program them using LEGO Mindstorms, to get a solid foundation in robotics.',
        date: '2012 - 2016',
        tags: ['Physics', 'Mathematics', 'LEGO Mindstorms'],
        url: 'https://www.gymnasium-neusiedl.at/'
    },
    {
        id: 14,
        category: 'Conferences & Service',
        name: 'IEEE ISMAR 2026',
        description: 'Paper presentation and live demo, XR-SPro workshop',
        text: 'Presented MetaMove at the XR-SPro workshop of the IEEE International Symposium on Mixed and Augmented Reality in Bari, followed by a hands-on demo where attendees steered a virtual GoFa cobot in mixed reality with their bare hands.',
        date: '2026',
        photo: '/images/ismar-2026.jpg',
        // Die Vortragenden stehen rechts im Bild: auf schmalen Karten (Handy)
        // dorthin schieben, statt die Mitte der Folie zu zeigen.
        photoPosition: '78% 55%',
        linkText: 'Workshop programme',
        tags: ['Mixed Reality', 'Conference', 'Paper', 'Demo'],
        url: 'https://sites.google.com/view/xr-spro2026/program',
    },
    {
        id: 11,
        category: 'Conferences & Service',
        name: 'IEEE ICRA 2026',
        description: 'Student volunteer',
        text: 'Student volunteer at the IEEE International Conference on Robotics and Automation in Vienna, the largest annual conference in robotics.',
        date: '2026',
        photo: '/images/icra-2026.jpg',
        linkText: 'View on LinkedIn',
        tags: ['Robotics', 'Conference', 'Volunteering'],
        url: 'https://www.linkedin.com/posts/uas-technikum-wien_changeourtomorrow-fhtechnikumwien-uastechnikumwien-activity-7477768452665937921-4nVw',
    },
    {
        id: 12,
        category: 'Conferences & Service',
        name: 'UAS Technikum Wien',
        description: 'Tour guide, open days',
        logo: '/logos/technikum-wien.svg',
        text: 'Showing prospective students around the robotics labs at the open days: what the machines do, what you learn on them, and what the degree actually looks like from the inside.',
        date: '2023 - 2025',
        tags: ['Outreach', 'Robotics', 'Teaching'],
        url: 'https://www.technikum-wien.at/',
    },
    {
        id: 6,
        category: 'Certificates',
        name: 'SolidWorks',
        logoIcon: SiDassaultsystemes,
        description: 'Certified for mechanical design',
        text: 'Certified for mechanical design, including 3D modeling. Developed expertise in SolidWorks, a leading CAD software used in the industry.',
        date: '2023',
        tags: ['CAD', '3D Modeling', 'Mechanical Design'],
        url: '/assets/Solidworks-Certificate.pdf'
    },
    {
        id: 7,
        category: 'Certificates',
        name: 'Quantum Computing',
        logoIcon: FaAtom,
        description: 'Certificaty for Quantum Computing',
        text: 'Certificate for Quantum Computing, including Quantum Algorithms and Quantum Machine Learning. Developed basics in Quantum Computing, a promising technology used in the industry.',
        date: '2023',
        tags: ['Quantum Computing', 'Quantum Algorithms'],
        url: '/assets/Certificate_quantum_computing.pdf'

    },
    {
        id: 13,
        category: 'Certificates',
        name: 'NASA Open Science',
        logoIcon: SiNasa,
        description: 'NASA Open Science 101',
        text: 'Full NASA Open Science 101 curriculum (Science Mission Directorate), including Open Science Essentials: open data, open code, open results, data management plans and licensing.',
        date: '2026',
        linkText: 'Verify on Credly',
        tags: ['Open Science', 'Open Data', 'Open Code'],
        url: 'https://www.credly.com/badges/5f910d40-39ba-4d4b-84ba-aa4272e13e87'
    }
];

interface SkillProps {
    skill: {
        id: number;
        category: string;
        name: string;
        description: string;
        text: string;
        date: string;
        tags: string[];
        url: string;
        logo?: string;
        logoIcon?: React.ElementType;
        photo?: string;
        photoPosition?: string;
        linkText?: string;
    };
}

/* Logos haben sehr unterschiedliche Seitenverhaeltnisse (Elektrobit fast
   quadratisch, Diakonie 7:1). Gleiche Hoehe laesst breite Wortmarken riesig
   wirken, gleiche Breite macht quadratische winzig. Deshalb bekommt jedes
   Logo dieselbe Flaeche: Hoehe = sqrt(Flaeche / Seitenverhaeltnis), in einem
   fuer alle gleich grossen weissen Feld. */
const LOGO_FLAECHE = 2000; // px^2, ein quadratisches Logo wird so 40 x 40 (Hoechstmass)
const LOGO_MAX_W = 100;
const LOGO_MAX_H = 40;

// Seitenverhaeltnis (Breite / Hoehe) aus viewBox bzw. Pixelgroesse der
// Dateien. Fest eingetragen, weil SVGs ohne width/height im Browser keine
// auslesbare Groesse haben. Neues Logo: hier eintragen.
const LOGO_VERHAELTNIS: Record<string, number> = {
    '/logos/ait.svg': 280 / 82.9,
    '/logos/diakonie.svg': 302 / 44,
    '/logos/mars.svg': 138 / 40,
    '/logos/technikum-wien.svg': 438.4 / 275.57,
    '/logos/htl-eisenstadt.svg': 1,
    '/logos/elektrobit.png': 1,
    '/logos/gymnasium-neusiedl.png': 1,
};

const LogoImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
    const verhaeltnis = LOGO_VERHAELTNIS[src] ?? 1;
    let h = Math.sqrt(LOGO_FLAECHE / verhaeltnis);
    let w = h * verhaeltnis;
    const faktor = Math.min(1, LOGO_MAX_W / w, LOGO_MAX_H / h);
    w *= faktor;
    h *= faktor;
    return (
        // eslint-disable-next-line @next/next/no-img-element -- plain img as before (Chakra Image)
        <img
            src={src}
            alt={alt}
            className="block object-contain"
            style={{ width: `${Math.round(w)}px`, height: `${Math.round(h)}px` }}
        />
    );
};

const Skill: React.FC<SkillProps> = ({ skill }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    return (
        <a
            key={skill.id}
            href={skill.url}
            target="_blank"
            rel="noopener noreferrer"
            ref={ref}
        >

            <div className={`card lift relative z-[1] w-full rounded-lg bg-gray-800 p-5 shadow-lg ${inView ? 'animate' : ''}`}>
                <div className="mb-3 flex flex-col items-stretch gap-2">
                    {/* Darf umbrechen: auf dem Handy passen Logo, langer
                        Firmenname und Datum nicht in eine Zeile, dann rutscht
                        das Datum darunter statt aus der Karte zu ragen. */}
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <div className="flex min-w-0 flex-row items-center gap-3">
                            {(skill.logo || skill.logoIcon) && (
                                <div className="flex h-[52px] w-[112px] shrink-0 items-center justify-center rounded-md bg-white">
                                    {skill.logo ? (
                                        <LogoImage src={skill.logo} alt={`${skill.name} logo`} />
                                    ) : (
                                        skill.logoIcon && <skill.logoIcon size="34px" className="text-gray-800" />
                                    )}
                                </div>
                            )}
                            <div className="min-w-0 text-lg leading-[1.375] font-bold tracking-[-0.01em] [overflow-wrap:anywhere] text-white sm:text-xl md:text-2xl">
                                {skill.name}
                            </div>
                        </div>
                        <div className="text-sm font-medium whitespace-nowrap text-gray-500">{skill.date}</div>
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#93A5FA] md:text-base">{skill.description}</div>
                    <div className="mt-1 text-sm leading-[1.65] font-normal text-gray-300 md:text-base">{skill.text}</div>
                    {/* Ein Foto sagt bei so einem Eintrag mehr als die Zeile
                        darueber. Feste Hoehe, damit die Karte beim Laden
                        nicht springt. */}
                    {/* Sichtbarer Hinweis, wohin die Karte fuehrt. Bewusst
                        kein eigenes <a>: die ganze Karte ist schon ein Link,
                        und ein Link im Link ist ungueltiges HTML. Ein Klick
                        auf das Abzeichen oeffnet denselben Beitrag. */}
                    {skill.linkText && (
                        <div className="mt-3 flex flex-row items-center gap-2 self-start rounded-full border border-gray-500 px-3 py-1.5 text-sm font-medium text-gray-200 transition-[background-color,color] duration-200 ease-in-out hover:bg-gray-600 hover:text-white">
                            {skill.url?.includes('linkedin.com')
                                ? <FaLinkedin className="size-[1em] text-[#0A66C2]" />
                                : <FaCertificate className="size-[1em] text-gray-300" />}
                            <div>{skill.linkText}</div>
                        </div>
                    )}
                    {skill.photo && (
                        // eslint-disable-next-line @next/next/no-img-element -- plain img as before (Chakra Image)
                        <img
                            src={skill.photo}
                            alt={skill.name}
                            className="mt-3 h-[200px] w-full rounded-md object-cover md:h-[280px]"
                            style={{ objectPosition: skill.photoPosition ?? 'center 35%' }}
                        />
                    )}
                </div>
                <div className="mt-3">
                    <ul className="flex list-none flex-wrap gap-2 p-0">
                        {skill.tags.map(tag => (
                            <Tag
                                key={tag}
                                className="rounded-full bg-transparent text-sm text-[rgba(226,232,240,0.8)] shadow-[inset_0_0_0_1px_rgba(226,232,240,0.8)]"
                            >
                                {tag}
                            </Tag>
                        ))}
                    </ul>
                </div>
            </div>
        </a>
    );
};

// Main About component
export default function About() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Get unique categories from the skills data
    // Reihenfolge fest vorgeben statt aus den Daten ableiten: Career
    // zuerst, weil das die Frage ist, die zuerst gestellt wird.
    const reihenfolge = ['Career', 'Conferences & Service', 'Education', 'Certificates'];
    const vorhanden = Array.from(new Set(skillsData.map(skill => skill.category)));
    const uniqueCategories = [
        ...reihenfolge.filter(c => vorhanden.includes(c)),
        ...vorhanden.filter(c => !reihenfolge.includes(c)),
    ];

    return (
        <div className="relative mt-20 flex min-h-[90vh] flex-col items-center overflow-hidden p-5">
            <div className="mx-auto w-full max-w-[800px] text-left xl:max-w-[1200px]">
                <SectionHeading>About</SectionHeading>

                {/* Das Portraet steht hier und nicht im Hero. Es ist kein
                    Projekt und auch kein Aushaengeschild, sondern gehoert zu
                    der Frage, wer das eigentlich ist. Der Ausschnitt ist
                    bewusst weiter als ein Avatar, damit Kittel und Logo
                    sichtbar bleiben. */}
                <div className="mt-8 flex flex-col items-center gap-5 text-center md:flex-row md:gap-8 md:text-left">
                    {/* eslint-disable-next-line @next/next/no-img-element -- plain img as before (Chakra Image) */}
                    <img
                        src="/images/profile-about.jpg"
                        alt="Elias Bitsch at the AIT Center for Technology Experience"
                        width={640}
                        height={640}
                        className="size-[180px] shrink-0 rounded-full border-[3px] border-solid border-brand object-cover shadow-[0_10px_30px_rgba(0,0,0,0.45)] md:size-[220px]"
                    />
                    <div className="text-base leading-[1.7] text-gray-300 md:text-lg">
                        Technical assistant at the AIT Center for Technology Experience and
                        Robotics Engineering master&apos;s student at UAS Technikum Wien. Most of
                        my work happens between a lab bench and a robot cell: building the thing,
                        then putting it in front of the people who are supposed to use it. In 2026
                        I presented MetaMove at IEEE ISMAR in Bari and volunteered at IEEE ICRA in
                        Vienna.
                    </div>
                </div>
            </div>

            <div className="mx-auto mt-8 grid w-full max-w-[800px] grid-cols-1 justify-center gap-4 xl:max-w-[1200px]">
                {uniqueCategories.map((category) => {
                    const categorySkills = skillsData.filter(skill => skill.category === category);

                    const icon =
                        category === 'Career' ? <FaBriefcase style={{ color: 'white', fontSize: '1.5em' }} /> :
                            category === 'Education' ? <FaGraduationCap style={{ color: 'white', fontSize: '2em' }} /> :
                                category === 'Certificates' ? <PiCertificateLight style={{ color: 'white', fontSize: '2em' }} /> :
                                    category === 'Conferences & Service' ? <FaHandsHelping style={{ color: 'white', fontSize: '1.5em' }} /> :
                                        null;

                    return (
                        <React.Fragment key={category}>
                            <div className="mt-8 mb-4 flex flex-row items-center gap-2">
                                <p className="relative text-2xl font-bold text-white after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-white after:content-['']">
                                    {category}
                                </p>
                                <div>
                                    {icon}
                                </div>
                            </div>
                            {categorySkills.map(skill => (
                                <Skill key={skill.id} skill={skill} />
                            ))}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}
