'use client';

import React, { useState } from 'react';
import { HStack, VStack, Tag, Box, SimpleGrid, Wrap, Text, Image, Flex } from '@chakra-ui/react';
import { useInView } from 'react-intersection-observer';
import { FaReact, FaBriefcase, FaGraduationCap, FaCertificate, FaAtom, FaHandsHelping, FaLinkedin } from 'react-icons/fa'; // Importing the React icon
import { SiDassaultsystemes, SiNasa } from 'react-icons/si';
import { PiCertificateLight } from "react-icons/pi";
import { url } from 'inspector';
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
        <Image
            src={src}
            alt={alt}
            width={`${Math.round(w)}px`}
            height={`${Math.round(h)}px`}
            objectFit="contain"
            display="block"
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

            <Box
                className={`card ${inView ? 'animate' : ''}`}
                bg="gray.800"
                p={5}
                borderRadius="lg"
                boxShadow="lg"
                position="relative"
                zIndex={1}
                _hover={{
                    transform: 'translateY(-5px)',
                    boxShadow: 'lg',
                }}
                width="100%"
                transition="transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease-in-out"
            >
                <VStack align="stretch" mb={3}>
                    {/* Darf umbrechen: auf dem Handy passen Logo, langer
                        Firmenname und Datum nicht in eine Zeile, dann rutscht
                        das Datum darunter statt aus der Karte zu ragen. */}
                    <Flex wrap="wrap" columnGap={4} rowGap={1} justify="space-between" align="center">
                        <HStack spacing={3} align="center" minW={0}>
                            {(skill.logo || skill.logoIcon) && (
                                <Box
                                    bg="white"
                                    borderRadius="md"
                                    flexShrink={0}
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    width="112px"
                                    height="52px"
                                >
                                    {skill.logo ? (
                                        <LogoImage src={skill.logo} alt={`${skill.name} logo`} />
                                    ) : (
                                        skill.logoIcon && (
                                            <Box as={skill.logoIcon} size="34px" color="gray.800" />
                                        )
                                    )}
                                </Box>
                            )}
                            <Box
                                fontSize={{ base: 'lg', sm: 'xl', md: '2xl' }}
                                fontWeight="700"
                                letterSpacing="-0.01em"
                                color="white"
                                lineHeight="short"
                                minW={0}
                                overflowWrap="anywhere"
                            >
                                {skill.name}
                            </Box>
                        </HStack>
                        <Box color="gray.500" fontSize="sm" fontWeight="500" whiteSpace="nowrap">
                            {skill.date}
                        </Box>
                    </Flex>
                    <Box fontSize={{ base: 'sm', md: 'md' }} fontWeight="500" color="#93A5FA" mt={1}>
                        {skill.description}
                    </Box>
                    <Box fontSize={{ base: 'sm', md: 'md' }} fontWeight="400" color="gray.300" lineHeight="1.65" mt={1}>
                        {skill.text}
                    </Box>
                    {/* Ein Foto sagt bei so einem Eintrag mehr als die Zeile
                        darueber. Feste Hoehe, damit die Karte beim Laden
                        nicht springt. */}
                    {/* Sichtbarer Hinweis, wohin die Karte fuehrt. Bewusst
                        kein eigenes <a>: die ganze Karte ist schon ein Link,
                        und ein Link im Link ist ungueltiges HTML. Ein Klick
                        auf das Abzeichen oeffnet denselben Beitrag. */}
                    {skill.linkText && (
                        <HStack
                            mt={3}
                            spacing={2}
                            alignSelf="flex-start"
                            px={3}
                            py={1.5}
                            borderRadius="full"
                            borderWidth="1px"
                            borderColor="gray.500"
                            color="gray.200"
                            fontSize="sm"
                            fontWeight="medium"
                            transition="background-color 0.2s ease, color 0.2s ease"
                            _hover={{ bg: 'gray.600', color: 'white' }}
                        >
                            {skill.url?.includes('linkedin.com')
                                ? <Box as={FaLinkedin} boxSize="1em" color="#0A66C2" />
                                : <Box as={FaCertificate} boxSize="1em" color="gray.300" />}
                            <Box>{skill.linkText}</Box>
                        </HStack>
                    )}
                    {skill.photo && (
                        <Image
                            src={skill.photo}
                            alt={skill.name}
                            mt={3}
                            width="100%"
                            height={{ base: '200px', md: '280px' }}
                            objectFit="cover"
                            objectPosition={skill.photoPosition ?? 'center 35%'}
                            borderRadius="md"
                        />
                    )}
                </VStack>
                <Wrap spacing={2} mt={3}>
                    {skill.tags.map(tag => (
                        <Tag
                            key={tag}
                            colorScheme="gray"
                            variant="outline"
                            borderRadius="full"
                            fontSize="sm"
                        >
                            {tag}
                        </Tag>
                    ))}
                </Wrap>
            </Box>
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
        <Box
            p={5}
           
            minH="90vh"
            display="flex"
            flexDirection="column"
            alignItems="center"
            position="relative"
            overflow="hidden"
            mt={20}
        >


            <Box textAlign="left" maxWidth={{ base: "800px", xl: "1200px" }} width="100%" mx="auto">
                <SectionHeading>About</SectionHeading>

                {/* Das Portraet steht hier und nicht im Hero. Es ist kein
                    Projekt und auch kein Aushaengeschild, sondern gehoert zu
                    der Frage, wer das eigentlich ist. Der Ausschnitt ist
                    bewusst weiter als ein Avatar, damit Kittel und Logo
                    sichtbar bleiben. */}
                <Flex
                    mt={8}
                    gap={{ base: 5, md: 8 }}
                    align="center"
                    direction={{ base: 'column', md: 'row' }}
                    textAlign={{ base: 'center', md: 'left' }}
                >
                    <Image
                        src="/images/profile-about.jpg"
                        alt="Elias Bitsch at the AIT Center for Technology Experience"
                        width={640}
                        height={640}
                        boxSize={{ base: '180px', md: '220px' }}
                        borderRadius="full"
                        objectFit="cover"
                        flexShrink={0}
                        border="3px solid"
                        borderColor="#3C5AF0"
                        boxShadow="0 10px 30px rgba(0,0,0,0.45)"
                    />
                    <Box fontSize={{ base: 'md', md: 'lg' }} color="gray.300" lineHeight="1.7">
                        Technical assistant at the AIT Center for Technology Experience and
                        Robotics Engineering master&apos;s student at UAS Technikum Wien. Most of
                        my work happens between a lab bench and a robot cell: building the thing,
                        then putting it in front of the people who are supposed to use it. In 2026
                        I presented MetaMove at IEEE ISMAR in Bari and volunteered at IEEE ICRA in
                        Vienna.
                    </Box>
                </Flex>
            </Box>

            <SimpleGrid
                columns={1}
                spacing={4}
                mt={8}
                mx="auto"
                maxWidth={{ base: "800px", xl: "1200px" }}
                width={'100%'}
                justifyContent="center"
            >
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
                            <HStack spacing={2} alignItems="center" mt={8} mb={4}>
                                <Text
                                    fontSize="2xl"
                                    fontWeight="bold"
                                    color="white"
                                    position="relative"
                                    _after={{
                                        content: '""',
                                        position: 'absolute',
                                        left: 0,
                                        bottom: -2,
                                        height: '2px',
                                        width: '100%',
                                        backgroundColor: 'white',
                                    }}
                                >
                                    {category}
                                </Text>
                                <Box>
                                    {icon}
                                </Box>
                            </HStack>
                            {categorySkills.map(skill => (
                                <Skill key={skill.id} skill={skill} />
                            ))}
                        </React.Fragment>
                    );
                })}
            </SimpleGrid>

        </Box>
    );
}
