import NavBar from './components/NavBar';
import ScrollMotion from './components/ScrollMotion';
import OverscrollBounce from './components/OverscrollBounce';
import Footer from './components/Footer'; // Import the Footer component
import { Providers } from './providers';
import { fonts } from './fonts';
import './globals.css'; // Import your global CSS file
import Script from 'next/script';

/* Ohne das steht im Browsertab nur die Adresse, und das Symbol fehlt.
   Next nimmt src/app/icon.png und apple-icon.png von selbst. */
export const metadata = {
  title: 'Elias Bitsch, robotics and mixed reality',
  description:
    'Robotics Engineering master student at UAS Technikum Wien and technical assistant at ' +
    'the AIT Center for Technology Experience. Mixed-reality systems for human-robot ' +
    'collaboration, tested with real operators.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode,
}) {
  return (
    <html lang="en" className={`${fonts.rubik.variable} dark`}>
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <ScrollMotion />
            <OverscrollBounce />
            <NavBar />
            {/* Das Gummiband bewegt nur den Inhalt, die fixe Leiste bleibt stehen. */}
            <div id="bounce-root" className="flex-1 pt-16 will-change-transform md:pt-[76px]">
              {children}
              <Footer />
            </div>
          </div>
        </Providers>
        {/* Besucherstatistik auf dem eigenen Server (Umami): ohne Cookies,
            speichert keine IP-Adressen. Siehe /privacy. */}
        <Script
          src="https://analytics.eliasbitsch.com/s.js"
          data-website-id="62dd316c-851a-45e6-bc11-9b98cace9b2d"
          data-domains="eliasbitsch.com,www.eliasbitsch.com"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
