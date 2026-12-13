'use client';

import React, { useState } from 'react';
import { Tag, TagLabel, TagLeftIcon } from '@/components/tag';
import { FaMicrochip, FaGears, FaRaspberryPi, FaWifi, FaEye, FaAws, FaJava, FaBolt, FaLaptopCode, FaBook, FaWrench } from 'react-icons/fa6';
import { FaTools, FaVrCardboard, FaRobot } from "react-icons/fa";
import { SiTailwindcss, SiCplusplus, SiPython, SiRos, SiLinux, SiGnubash, SiDocker, SiOpencv, SiC, SiJavascript, SiTypescript, SiHtml5, SiCss, SiSass, SiNextdotjs, SiReact, SiMysql, SiArduino, SiEasyeda, SiAutodesk, SiGit, SiJenkins, SiWireshark, SiKalilinux, SiUnity, SiThreedotjs } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';
import { MdElectricBolt, MdFactory } from "react-icons/md";
import { RiJavascriptFill } from "react-icons/ri";
import { PiDotsThreeBold } from "react-icons/pi";
import { useInView } from 'react-intersection-observer';

import Icon from '@mdi/react';
import { mdiPrinter3d } from '@mdi/js';
import SectionHeading from '../components/SectionHeading';

// Example skills data
const skillsData = [
    
        { id: 8, category: 'Programming', name: 'C', description: 'Embedded systems', icon: SiC },
        { id: 1, category: 'Programming', name: 'C++', description: 'Robotics software', icon: SiCplusplus },
        { id: 2, category: 'Programming', name: 'Python', description: 'Robotics software', icon: SiPython },
        { id: 3, category: 'Programming', name: 'ROS/ROS2', description: 'Robotics framework', icon: SiRos },
        { id: 7, category: 'Programming', name: 'OpenCV', description: 'Computer vision', icon: SiOpencv },
        { id: 4, category: 'Programming', name: 'Linux', description: 'Operating system for robotics', icon: SiLinux },
        { id: 6, category: 'Programming', name: 'Docker', description: 'Containerization & Deployment', icon: SiDocker },
        { id: 29, category: 'Libraries & Services', name: 'Git', description: 'Version control', icon: SiGit },
        { id: 24, category: 'Electronics', name: 'Microcontrollers', description: 'Microcontroller-based systems', icon: FaMicrochip },
        { id: 20, category: 'Electronics', name: 'Raspberry Pi', description: 'Single-board computer', icon: FaRaspberryPi },
        { id: 21, category: 'Electronics', name: 'Arduino', description: 'Microcontroller programming', icon: SiArduino },
        { id: 25, category: 'Design', name: 'SolidWorks', description: '3D CAD design', icon: FaWrench },
        { id: 26, category: 'Design', name: 'Fusion360', description: '3D CAD design', icon: SiAutodesk },
        { id: 27, category: 'Design', name: '3D Printing', description: 'Prototyping', icon: () => <Icon path={mdiPrinter3d} size={1.5} /> },
        { id: 9, category: 'Programming', name: 'PLC-programming', description: 'Industrial automation', icon: MdFactory },
        { id: 28, category: 'Libraries & Services', name: 'AWS', description: 'Cloud computing', icon: FaAws },
        { id: 30, category: 'Tools', name: 'Wireshark', description: 'Network analysis', icon: SiWireshark },
        { id: 33, category: 'Tools', name: 'aircrack-ng', description: 'Wireless security', icon: FaWifi },
        { id: 10, category: 'Programming', name: 'Java', description: 'Enterprise development', icon: FaJava },
        { id: 11, category: 'Programming', name: 'JavaScript', description: 'Web development', icon: RiJavascriptFill },
        { id: 12, category: 'Programming', name: 'TypeScript', description: 'Web development', icon: SiTypescript },
        { id: 13, category: 'Programming', name: 'HTML', description: 'Web development', icon: SiHtml5 },
        { id: 14, category: 'Programming', name: 'CSS', description: 'Web development', icon: SiCss },
        { id: 17, category: 'Programming', name: 'Next.js', description: 'Web development', icon: SiNextdotjs },
        { id: 18, category: 'Programming', name: 'React Native', description: 'Mobile app development', icon: SiReact },
        { id: 19, category: 'Programming', name: 'SQL', description: 'Database management', icon: SiMysql },
        { id: 34, category: 'Electronics', name: 'Soldering', description: 'Electronics assembly', icon: MdElectricBolt },
        { id: 35, category: 'Electronics', name: 'EasyEDA', description: 'PCB design', icon: FaMicrochip },
        { id: 36, category: 'Electronics', name: 'Arduino', description: 'Arduino related', icon: SiArduino },
        { id: 37, category: 'Programming', name: 'C#', description: 'Game & application development', icon: TbBrandCSharp },
        { id: 38, category: 'Programming', name: 'Unity', description: 'Game engine & VR development', icon: SiUnity },
        { id: 39, category: 'Programming', name: 'VR Development', description: 'Virtual reality applications', icon: FaVrCardboard },
        { id: 40, category: 'Tools', name: 'ABB Robot Studio', description: 'Robot simulation & programming', icon: FaRobot },
        { id: 41, category: 'Libraries & Services', name: 'MoveIt', description: 'Motion planning for ROS', icon: SiRos },
        { id: 42, category: 'Programming', name: 'Three.js', description: '3D web graphics', icon: SiThreedotjs },
        { id: 43, category: 'Programming', name: 'Tailwind CSS', description: 'Utility-first CSS framework', icon: SiTailwindcss }
];

export default function Skillset() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const handleFilterChange = (category: string) => {
        setSelectedCategory(category);
    };

    // Filter skills based on the selected category
    const filteredSkills = selectedCategory === 'All'
        ? skillsData
        : skillsData.filter(skill => skill.category === selectedCategory);

    return (
        <div className="relative mt-20 flex min-h-[90vh] flex-col items-center overflow-hidden p-5">
            <div className="mx-auto w-full max-w-[800px] text-left xl:max-w-[1200px]">
                <SectionHeading>Skillset</SectionHeading>
            </div>

            <div className="mx-auto mt-4 w-full max-w-[800px] xl:max-w-[1200px]">
                <p className="text-lg">A list of my technical skills.</p>
            </div>

            <div className="mx-auto mt-4 w-full max-w-[800px] xl:max-w-[1200px]">
                <ul className="flex list-none flex-wrap justify-center gap-4 p-0">
                    {[
                        { label: "All", icon: FaBolt, category: "All" },
                        { label: "Programming", icon: FaLaptopCode, category: "Programming" },
                        { label: "Electronics", icon: FaMicrochip, category: "Electronics" },
                        { label: "Design", icon: FaWrench, category: "Design" },
                        { label: "Libraries & Services", icon: FaBook, category: "Libraries & Services" },
                        { label: "Tools", icon: FaTools, category: "Tools" }
                    ].map((item) => (
                        <li key={item.category} className="flex items-start">
                            <Tag
                                size="lg"
                                onClick={() => handleFilterChange(item.category)}
                                className="flex cursor-pointer items-center rounded-full bg-gray-800 px-4 py-2 text-[#718096]"
                                style={{ boxShadow: selectedCategory === item.category ? '0 0 0 3px rgba(66, 153, 225, 0.6)' : 'none' }}
                            >
                                <TagLeftIcon className="size-3" as={item.icon} />
                                <TagLabel>{item.label}</TagLabel>
                            </Tag>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mx-auto mt-8 grid w-full max-w-[600px] grid-cols-1 justify-center gap-4 md:grid-cols-2 xl:max-w-[1000px] xl:grid-cols-3">
                {filteredSkills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} />
                ))}
            </div>
        </div>
    );
}

// SkillCard component
type Skill = {
    id: number;
    category: string;
    name: string;
    description: string;
    icon: React.ElementType;
};

function SkillCard({ skill }: { skill: Skill }) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    return (
        <div ref={ref} className={`card lift rounded-lg bg-gray-700 p-4 ${inView ? 'animate' : ''}`}>
            <div className="flex items-start gap-4">
                <skill.icon className="size-10" />
                <div className="flex-1 overflow-hidden">
                    <div className="mb-1 font-bold">{skill.name}</div>
                    {/* Umbrechen statt abschneiden: auf dem Handy verschwand
                        sonst die Haelfte der Beschreibung hinter "..." */}
                    <div className="text-sm text-gray-400">{skill.description}</div>
                </div>
            </div>
        </div>
    );
}
