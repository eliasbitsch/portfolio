import SectionHeading from '../components/SectionHeading';

export const metadata = {
  title: 'Privacy | Elias Bitsch',
};

/* Bewusst kurz und ohne Ortsangabe: sagt ehrlich, was gezaehlt wird und
   was nicht. Die Statistik laeuft auf dem eigenen Server ohne Cookies. */
export default function PrivacyPage() {
  return (
    <div className="mx-auto mt-20 mb-10 max-w-[760px] px-5">
      <SectionHeading>Privacy</SectionHeading>

      <p className="mt-8 text-gray-300">
        This is a personal website. It sets no cookies, shows no ads and contains no social media plugins. Links to
        LinkedIn, GitHub and other sites are plain links; nothing is loaded from them until you click.
      </p>

      <h3 className="mt-8 mb-2 font-heading text-xl leading-[1.2] font-bold">
        Anonymous visitor statistics
      </h3>
      <p className="text-gray-300">
        To see how many people visit and which pages they read, this site uses{' '}
        <a href="https://umami.is" target="_blank" rel="noopener noreferrer" className="underline">
          Umami
        </a>
        , an open-source analytics tool that runs on my own server. It counts page views together with the referring
        site, browser, operating system, device type, screen size, language and the approximate location (country,
        region, city) derived from the IP address. Your IP address itself is not stored, no cookies are set, and you
        are not tracked across other websites. The data stays on my server and is not shared with anyone.
      </p>

      <h3 className="mt-8 mb-2 font-heading text-xl leading-[1.2] font-bold">
        Hosting
      </h3>
      <p className="text-gray-300">
        The site runs on a server rented from IONOS SE in Germany. To deliver pages, the server necessarily processes
        technical connection data such as your IP address.
      </p>

      <h3 className="mt-8 mb-2 font-heading text-xl leading-[1.2] font-bold">
        Contact
      </h3>
      <p className="text-gray-300">
        If you write to me, I use your message and address only to reply. For questions about your data, or to ask for
        information about or deletion of it, write to{' '}
        <a href="mailto:eliasbitsch@hotmail.com" className="underline">
          eliasbitsch@hotmail.com
        </a>
        .
      </p>
    </div>
  );
}
