import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

// Components
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/layout/ScrollProgress';
import FloatingCTA from '@/components/layout/FloatingCTA';
import CookieConsent from '@/components/layout/CookieConsent';
import ExitIntent from '@/components/layout/ExitIntent';
import SocialProofToast from '@/components/layout/SocialProofToast';
import CustomCursor from '@/components/animations/CustomCursor';
import PageLoader from '@/components/animations/PageLoader';

// Font definitions
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Karma Globals | AI-Powered Digital Marketing Agency India',
  description: "India's leading AI-powered digital marketing agency specializing in Real Estate & E-Commerce. Get high-quality leads, WhatsApp automation & news PR.",
  keywords: [
    'AI digital marketing agency India',
    'digital marketing for real estate India',
    'real estate lead generation agency Noida',
    'Google Ads management India',
    'Meta advertising for real estate',
    'e-commerce digital marketing agency',
    'SEO services for real estate',
    'WhatsApp marketing automation India',
    'social media management real estate'
  ],
  authors: [{ name: 'Rahul Dubey' }],
  creator: 'Rahul Dubey',
  publisher: 'Karma Globals Digital Technology',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://www.karmaglobals.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* ========================================================== */}
        {/* MARKETING PIXEL & TRACKING PLACEHOLDERS                    */}
        {/* ========================================================== */}

        {/* 1. Google Analytics 4 (GA4) Placeholder */}
        {/* 
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX', { page_path: window.location.pathname });
          `
        }} />
        */}

        {/* 2. Meta Pixel Placeholder */}
        {/* 
        <script dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID_HERE');
            fbq('track', 'PageView');
          `
        }} />
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }}
               src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID_HERE&ev=PageView&noscript=1" />
        </noscript>
        */}

        {/* 3. LinkedIn Insight Tag Placeholder */}
        {/* 
        <script dangerouslySetInnerHTML={{
          __html: `
            _linkedin_partner_id = "YOUR_PARTNER_ID_HERE";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            (function(l) {
            if (!l) {window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);
            })(window.lintrk);
          `
        }} />
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} alt=""
               src="https://px.ads.linkedin.com/collect/?pid=YOUR_PARTNER_ID_HERE&fmt=gif" />
        </noscript>
        */}
      </head>
      
      <body className="flex min-h-full flex-col bg-[#0A0A0F] text-[#F0F0FF] antialiased transition-colors duration-300">
        {/* Branded Loading Screen */}
        <PageLoader />

        {/* Custom Trailing Glow Cursor */}
        <CustomCursor />

        {/* Top Scroll Indicator Progress Bar */}
        <ScrollProgress />

        {/* Sticky Glassmorphic Navbar */}
        <Navbar />

        {/* Main Content Viewport */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Cohesive Footer */}
        <Footer />

        {/* Mobile Sticky Action Bar / Desktop WhatsApp Float */}
        <FloatingCTA />

        {/* Privacy & Cookie Notification */}
        <CookieConsent />

        {/* Exit Intent Marketing Capture */}
        <ExitIntent />

        {/* Social Proof Live Nudges */}
        <SocialProofToast />
      </body>
    </html>
  );
}
