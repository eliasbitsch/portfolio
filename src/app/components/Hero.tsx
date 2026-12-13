'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';
import { MdOutlineMailOutline } from "react-icons/md";
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const socials = [
  { label: 'GitHub', href: 'https://github.com/eliasbitsch', icon: <FaGithub size="2rem" color="white" /> },
  { label: 'Email', href: 'mailto:eliasbitsch@hotmail.com', icon: <MdOutlineMailOutline size="2rem" color="white" /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/elias-bitsch-a1b617239/', icon: <FaLinkedin size="2rem" color="#0A66C2" /> },
  { label: 'Resume', href: '/assets/CV_Elias_Bitsch.pdf', icon: <FaFileAlt size="2rem" color="white" /> },
];

const slideIn = {
  initial: { opacity: 0, x: '-20vw' },
  animate: { opacity: 1, x: 0 },
};

const introClass =
  'z-[1] mx-auto mb-2 max-w-full text-sm leading-[1.6] text-white sm:text-lg md:mb-3 md:max-w-[700px] md:text-2xl xl:max-w-[900px]';

export default function Hero() {
  return (
    <div className="hero-motion relative flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-5 py-6 text-center md:min-h-[calc(100vh-76px)] md:px-8 md:py-10">

      {/* Portraet neben dem Namen, nicht darueber. Darueber schiebt es die
          Symbolzeile unter den Rand, und auf einem iPhone SE ist dafuer
          kein Platz: der Hero fuellt dort 603 von 667 Pixeln. Neben dem
          Namen kostet es fast keine Hoehe. */}
      <motion.div
        className="z-[1] mb-3 flex flex-row flex-wrap items-center justify-center gap-4 md:mb-5 md:gap-7"
        {...slideIn}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- plain img as before (Chakra Image) */}
        <img
          src="/images/profile.jpg"
          alt="Elias Bitsch"
          width={900}
          height={900}
          className="size-[120px] shrink-0 rounded-full border-[3px] border-solid border-brand object-cover shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[160px] md:size-[220px]"
        />
        <h1
          /* Auf einem iPhone SE stehen 667 Pixel zur Verfuegung. Mit den
             alten Groessen war der Hero 860 hoch und die Symbolzeile lag
             unter dem Rand, also unsichtbar. Genau die soll aber
             angeklickt werden. */
          className="mb-0 text-left font-heading text-3xl leading-[1.33] font-[1000] text-brand sm:text-5xl md:text-6xl md:leading-[1.2]"
        >
          Elias Bitsch
        </h1>
      </motion.div>

      <motion.p className={introClass} {...slideIn} transition={{ duration: 0.3, ease: 'easeInOut' }}>
        I make machines <b>easier for people to work with</b>. Sometimes that means a headset
        and your bare hands instead of a control panel. Sometimes it means pointing at a real
        part instead of clicking on a screen.
      </motion.p>


      {/* Der Kern fuer alles, was mit Lernen zu tun hat. Steht bewusst als
          eigener kurzer Absatz und nicht am Ende des vorigen, sonst liest ihn
          niemand. */}
      <motion.p className={introClass} {...slideIn} transition={{ duration: 0.3, ease: 'easeInOut', delay: 0.1 }}>
        I build both sides, the hardware and the software, and I test them with the people who
        have to use them. Robotics Engineering master&apos;s student at UAS Technikum Wien,
        technical assistant at the AIT Center for Technology Experience.
      </motion.p>

      {/* Social Media & Resume Links with Hover Text */}
      <div className="z-[1] mt-3 flex flex-row items-center gap-6 md:mt-6 md:gap-10">
        {socials.map(({ label, href, icon }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <a href={href} target="_blank" rel="noopener noreferrer" className="cursor-pointer outline-none">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="rounded-lg bg-transparent p-2 transition-all duration-300 ease-in-out hover:scale-110 hover:bg-gray-700 hover:text-white">
                    {icon}
                  </div>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  sideOffset={6} /* measured gap of the former Chakra tooltip */
                  showArrow={false}
                  className="rounded-sm bg-gray-800 px-2 py-0.5 text-sm font-medium text-white shadow-md"
                >
                  {label}
                </TooltipContent>
              </Tooltip>
            </a>
            <p className="mt-1 text-sm text-gray-400 opacity-0 transition-opacity duration-300 ease-in-out hover:opacity-100">
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
