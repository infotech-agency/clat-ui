

// import './globals.css';
// import type { Metadata } from 'next';
// import type { ReactNode } from 'react';
// import { Inter, Poppins } from 'next/font/google';

// import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
// import { Navbar } from '@/components/layout/Navbar';
// import { Footer } from '@/components/layout/Footer';
// import { FloatingButtons } from '@/components/layout/FloatingButtons';
// import { EnquiryPopup } from '@/components/layout/EnquiryPopup';

// const inter = Inter({
//   subsets: ['latin'],
//   variable: '--font-inter',
//   display: 'swap',
// });

// const poppins = Poppins({
//   subsets: ['latin'],
//   weight: ['400', '500', '600', '700', '800'],
//   variable: '--font-poppins',
//   display: 'swap',
// });

// const SITE_URL = 'https://www.clatscholars.com';
// const GA_ID = 'G-11MVLGPL0Z';

// export const metadata: Metadata = {
//   metadataBase: new URL(SITE_URL),

//   title: {
//     default:
//       'Best CLAT Coaching in Delhi NCR | CLAT Preparation | CLAT Scholars',
//     template: '%s | CLAT Scholars',
//   },

//   description:
//     'Prepare for CLAT at CLAT Scholars in Delhi NCR with advocate-faculty, online, offline batches and personal mentoring. Book your free counselling session today.',

//   keywords: [
//     'CLAT coaching',
//     'CLAT coaching Noida',
//     'CLAT coaching Delhi',
//     'AILET coaching',
//     'law entrance exam coaching',
//     'best CLAT institute',
//     'CLAT Scholars',
//     'NLU coaching',
//   ],

//   authors: [{ name: 'CLAT Scholars' }],
//   creator: 'CLAT Scholars',
//   publisher: 'CLAT Scholars',

//   // Next.js automatically adds this verification meta tag to <head>.
//   verification: {
//     google: 'q9Nl-sp9PjRBzht8hVM7KN74SLf50-s5Cj4cFzQDSkQ',
//   },

//   //  verification: {
//   //   google: 'GVoGPx0ePDh5aDYjoyRAet_dSknp3e3h6wuiOA4saG4',
//   // },

//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-image-preview': 'large',
//       'max-snippet': -1,
//     },
//   },

//   alternates: {
//     canonical: '/',
//   },

//   openGraph: {
//     type: 'website',
//     locale: 'en_IN',
//     url: SITE_URL,
//     siteName: 'CLAT Scholars',
//     title: 'CLAT Scholars | Best CLAT Coaching in Delhi NCR',
//     description:
//       'Expert CLAT, AILET & law entrance coaching with personal mentorship, small batches, and top NLU faculty. Centres in Noida, Indirapuram & Delhi.',
//     images: [
//       {
//         url: '/og-image.jpg',
//         width: 1200,
//         height: 630,
//         alt: 'CLAT Scholars',
//       },
//     ],
//   },

//   twitter: {
//     card: 'summary_large_image',
//     title: 'CLAT Scholars | Best CLAT Coaching in Delhi NCR',
//     description:
//       'Expert CLAT, AILET & law entrance coaching with personal mentorship, small batches, and top NLU faculty.',
//     images: ['/og-image.jpg'],
//   },

//   icons: {
//     icon: '/favicon.ico',
//     apple: '/apple-touch-icon.png',
//   },

//   manifest: '/site.webmanifest',
// };

// /* ---------- New JSON-LD schemas ---------- */

// const organizationSchema = {
//   '@context': 'https://schema.org',
//   '@type': 'Organization',
//   name: 'CLAT Scholars',
//   url: 'https://www.clatscholars.com/',
//   logo: 'https://www.clatscholars.com/logo.jpg',
//   contactPoint: {
//     '@type': 'ContactPoint',
//     telephone: '+918588890203',
//     contactType: 'customer service',
//     contactOption: 'TollFree',
//     areaServed: 'IN',
//     availableLanguage: 'en',
//   },
//   sameAs: [
//     'https://www.facebook.com/clatscholars',
//     'https://www.instagram.com/clatscholars',
//     'https://www.linkedin.com/company/clatscholars',
//   ],
// };

// const websiteSchema = {
//   '@context': 'https://schema.org/',
//   '@type': 'WebSite',
//   name: 'CLAT Scholars',
//   url: 'https://www.clatscholars.com/',
//   potentialAction: {
//     '@type': 'SearchAction',
//     target:
//       'https://www.clatscholars.com/courses/clat-regular-batch-ascent-12{search_term_string}',
//     'query-input': 'required name=search_term_string',
//   },
// };

// const educationalOrgSchema = {
//   '@context': 'https://schema.org',
//   '@type': 'EducationalOrganization',
//   name: 'CLAT Scholars',
//   url: 'https://www.clatscholars.com',
//   logo: 'https://www.clatscholars.com/logo.png',
//   sameAs: [
//     'https://www.facebook.com/clatscholars',
//     'https://www.instagram.com/clatscholars',
//     'https://www.linkedin.com/company/clatscholars',
//   ],
//   contactPoint: [
//     {
//       '@type': 'ContactPoint',
//       telephone: '+91-8588890203',
//       contactType: 'admissions',
//       areaServed: 'IN',
//     },
//   ],
//   location: [
//     {
//       '@type': 'Place',
//       name: 'Noida Centre',
//       address: {
//         '@type': 'PostalAddress',
//         streetAddress: 'Sector 18',
//         addressLocality: 'Noida',
//         addressRegion: 'Uttar Pradesh',
//         addressCountry: 'IN',
//       },
//       telephone: '+91-8588890203',
//     },
//     {
//       '@type': 'Place',
//       name: 'Indirapuram Centre',
//       address: {
//         '@type': 'PostalAddress',
//         streetAddress: 'Indirapuram',
//         addressLocality: 'Ghaziabad',
//         addressRegion: 'Uttar Pradesh',
//         addressCountry: 'IN',
//       },
//       telephone: '+91-8588890202',
//     },
//     {
//       '@type': 'Place',
//       name: 'Karkardooma Delhi Centre',
//       address: {
//         '@type': 'PostalAddress',
//         streetAddress: 'Karkardooma',
//         addressLocality: 'Delhi',
//         addressRegion: 'Delhi',
//         addressCountry: 'IN',
//       },
//       telephone: '+91-8588890201',
//     },
//   ],
// };

// const structuredData = [organizationSchema, websiteSchema, educationalOrgSchema];

// export default function RootLayout({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   return (
//     <html
//       lang="en"
//       className={`${inter.variable} ${poppins.variable}`}
//     >
//       <head>
//         {/* Google Analytics */}
//         <script
//           async
//           src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
//         />

//         <script
//           id="google-analytics"
//           dangerouslySetInnerHTML={{
//             __html: `
//               window.dataLayer = window.dataLayer || [];
//               function gtag(){dataLayer.push(arguments);}
//               gtag('js', new Date());
//               gtag('config', '${GA_ID}');
//             `,
//           }}
//         />
//       </head>

//       <body className="font-sans">
//         <AnnouncementBar />
//         <Navbar />

//         <main>{children}</main>

//         <Footer />
//         <FloatingButtons />
//         <EnquiryPopup />

//         {/* Structured Data (JSON-LD) */}
//         {structuredData.map((schema, i) => (
//           <script
//             key={i}
//             type="application/ld+json"
//             dangerouslySetInnerHTML={{
//               __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
//             }}
//           />
//         ))}
//       </body>
//     </html>
//   );
// }

import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Poppins } from 'next/font/google';

import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingButtons } from '@/components/layout/FloatingButtons';
import { EnquiryPopup } from '@/components/layout/EnquiryPopup';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const SITE_URL = 'https://www.clatscholars.com';
const GTM_ID = 'GTM-WHK6WSRT';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      'Best CLAT Coaching in Delhi NCR | CLAT Preparation | CLAT Scholars',
    template: '%s | CLAT Scholars',
  },

  description:
    'Prepare for CLAT at CLAT Scholars in Delhi NCR with advocate-faculty, online, offline batches and personal mentoring. Book your free counselling session today.',

  keywords: [
    'CLAT coaching',
    'CLAT coaching Noida',
    'CLAT coaching Delhi',
    'AILET coaching',
    'law entrance exam coaching',
    'best CLAT institute',
    'CLAT Scholars',
    'NLU coaching',
  ],

  authors: [{ name: 'CLAT Scholars' }],
  creator: 'CLAT Scholars',
  publisher: 'CLAT Scholars',

  // Next.js automatically adds this verification meta tag to <head>.
  verification: {
    google: 'q9Nl-sp9PjRBzht8hVM7KN74SLf50-s5Cj4cFzQDSkQ',
  },

  //  verification: {
  //   google: 'GVoGPx0ePDh5aDYjoyRAet_dSknp3e3h6wuiOA4saG4',
  // },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'CLAT Scholars',
    title: 'CLAT Scholars | Best CLAT Coaching in Delhi NCR',
    description:
      'Expert CLAT, AILET & law entrance coaching with personal mentorship, small batches, and top NLU faculty. Centres in Noida, Indirapuram & Delhi.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CLAT Scholars',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'CLAT Scholars | Best CLAT Coaching in Delhi NCR',
    description:
      'Expert CLAT, AILET & law entrance coaching with personal mentorship, small batches, and top NLU faculty.',
    images: ['/og-image.jpg'],
  },

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',
};

/* ---------- New JSON-LD schemas ---------- */

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CLAT Scholars',
  url: 'https://www.clatscholars.com/',
  logo: 'https://www.clatscholars.com/logo.jpg',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+918588890203',
    contactType: 'customer service',
    contactOption: 'TollFree',
    areaServed: 'IN',
    availableLanguage: 'en',
  },
  sameAs: [
    'https://www.facebook.com/clatscholars',
    'https://www.instagram.com/clatscholars',
    'https://www.linkedin.com/company/clatscholars',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org/',
  '@type': 'WebSite',
  name: 'CLAT Scholars',
  url: 'https://www.clatscholars.com/',
  potentialAction: {
    '@type': 'SearchAction',
    target:
      'https://www.clatscholars.com/courses/clat-regular-batch-ascent-12{search_term_string}',
    'query-input': 'required name=search_term_string',
  },
};

const educationalOrgSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'CLAT Scholars',
  url: 'https://www.clatscholars.com',
  logo: 'https://www.clatscholars.com/logo.png',
  sameAs: [
    'https://www.facebook.com/clatscholars',
    'https://www.instagram.com/clatscholars',
    'https://www.linkedin.com/company/clatscholars',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-8588890203',
      contactType: 'admissions',
      areaServed: 'IN',
    },
  ],
  location: [
    {
      '@type': 'Place',
      name: 'Noida Centre',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sector 18',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      telephone: '+91-8588890203',
    },
    {
      '@type': 'Place',
      name: 'Indirapuram Centre',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Indirapuram',
        addressLocality: 'Ghaziabad',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      telephone: '+91-8588890202',
    },
    {
      '@type': 'Place',
      name: 'Karkardooma Delhi Centre',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Karkardooma',
        addressLocality: 'Delhi',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
      telephone: '+91-8588890201',
    },
  ],
};

const structuredData = [organizationSchema, websiteSchema, educationalOrgSchema];

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable}`}
    >
      <head>
        {/* Google Tag Manager */}
        <script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `,
          }}
        />
      </head>

      <body className="font-sans">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <AnnouncementBar />
        <Navbar />

        <main>{children}</main>

        <Footer />
        <FloatingButtons />
        <EnquiryPopup />

        {/* Structured Data (JSON-LD) */}
        {structuredData.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
            }}
          />
        ))}
      </body>
    </html>
  );
}