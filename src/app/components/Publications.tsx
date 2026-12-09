'use client';

import React from 'react';
import { Box, VStack, HStack, Stack, Tag, Wrap, Link } from '@chakra-ui/react';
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

const PublicationCard: React.FC<{ publication: Publication }> = ({ publication }) => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    const card = (
        <Box
            ref={ref}
            className={`card ${inView ? 'animate' : ''}`}
            bg="gray.800"
            p={5}
            borderRadius="lg"
            boxShadow="lg"
            width="100%"
            _hover={{ transform: 'translateY(-5px)', boxShadow: 'lg' }}
            transition="transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease-in-out"
        >
            <VStack align="stretch" mb={3}>
                <HStack spacing={3} justify="space-between" align="flex-start">
                    <Box fontSize={{ base: 'md', md: 'xl' }} fontWeight="700" letterSpacing="-0.01em" lineHeight="short" color="white">
                        {publication.title}
                    </Box>
                    <Box color="gray.500" fontSize="sm" fontWeight="500" flexShrink={0}>
                        {publication.date}
                    </Box>
                </HStack>
                <Box fontSize="sm" fontWeight="400" color="gray.400" mt={1}>
                    {publication.authors.split(/(Elias Bitsch)/).map((teil, i) =>
                        teil === 'Elias Bitsch'
                            ? <Box as="span" key={i} fontWeight="600" color="gray.200">{teil}</Box>
                            : teil
                    )}
                </Box>
                <Stack
                    direction={{ base: 'column', md: 'row' }}
                    spacing={{ base: 2, md: 3 }}
                    mt={2}
                    align={{ base: 'flex-start', md: 'center' }}
                >
                    <Tag
                        colorScheme={publication.statusColor}
                        borderRadius="full"
                        fontSize="xs"
                        flexShrink={0}
                    >
                        {publication.status}
                    </Tag>
                    <Box fontSize={{ base: 'sm', md: 'md' }} fontWeight="500" color="#93A5FA">
                        {publication.venue}
                    </Box>
                </Stack>
            </VStack>
            <Wrap spacing={2} mt={3}>
                {publication.tags.map(tag => (
                    <Tag key={tag} colorScheme="gray" variant="outline" borderRadius="full" fontSize="sm">
                        {tag}
                    </Tag>
                ))}
            </Wrap>
            {publication.pdf && (
                <HStack spacing={3} mt={4}>
                    <Link
                        href={publication.pdf}
                        isExternal
                        px={3}
                        py={1}
                        borderRadius="full"
                        bg="#3C5AF0"
                        color="white"
                        fontSize="sm"
                        fontWeight="semibold"
                        _hover={{ textDecoration: 'none', bg: '#2F48C8' }}
                    >
                        PDF
                    </Link>
                    {publication.url && (
                        <Link
                            href={publication.url}
                            isExternal
                            px={3}
                            py={1}
                            borderRadius="full"
                            border="1px solid"
                            borderColor="gray.500"
                            color="gray.200"
                            fontSize="sm"
                            fontWeight="semibold"
                            _hover={{ textDecoration: 'none', borderColor: 'gray.300' }}
                        >
                            {publication.urlLabel ?? 'Link'}
                        </Link>
                    )}
                </HStack>
            )}
        </Box>
    );

    if (publication.pdf) return card;

    return publication.url ? (
        <Link href={publication.url} isExternal _hover={{ textDecoration: 'none' }}>
            {card}
        </Link>
    ) : (
        card
    );
};

export default function Publications() {
    return (
        <Box p={5} pt={{ base: 24, md: 28 }} minH="100vh">
            <Box textAlign="left" maxWidth={{ base: "800px", xl: "1200px" }} width="100%" mx="auto">
                <SectionHeading>Publications &amp; demonstrations</SectionHeading>
                <Box fontSize="md" color="gray.400" mt={3} mb={8}>
                    ORCID{' '}
                    <Link href="https://orcid.org/0009-0007-4777-554X" isExternal color="#3C5AF0">
                        0009-0007-4777-554X
                    </Link>
                </Box>

                {/* Beide Bloecke tragen dieselbe Ueberschriftenebene. Vorher
                    stand der Auftritt unter "Publications" und las sich damit
                    wie eine Unterkategorie davon. */}
                <Box fontSize="xl" fontWeight="bold" color="white" mb={4}>
                    Papers
                </Box>
                <VStack spacing={5} align="stretch">
                    {publications.map(publication => (
                        <PublicationCard key={publication.id} publication={publication} />
                    ))}
                </VStack>



                {/* Kein "Talks": gehalten wurde nie ein Vortrag, gezeigt wurde
                    jeweils ein laufendes System vor Publikum. */}
                <Box fontSize="xl" fontWeight="bold" color="white" mt={12} mb={4}>
                    Public demonstrations
                </Box>
                <VStack spacing={5} align="stretch">
                    {appearances.map(item => (
                        <PublicationCard key={item.id} publication={item} />
                    ))}
                </VStack>
            </Box>
        </Box>
    );
}
