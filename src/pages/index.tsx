import React, { useEffect } from 'react';
import Head from 'next/head';
import IndexSectionNavigations17 from '../components/navigations/IndexSectionNavigations17';
import IndexSectionNavigations18 from '../components/navigations/IndexSectionNavigations18';
import IndexSectionNewsletter19 from '../components/newsletter/IndexSectionNewsletter19';
import IndexSectionHeaders16 from '../components/headers/IndexSectionHeaders16';
import IndexSectionNumbers4 from '../components/numbers/IndexSectionNumbers4';
import IndexSectionLogos9 from '../components/logos/IndexSectionLogos9';
import IndexSectionTeams13 from '../components/teams/IndexSectionTeams13';
import IndexSectionTestimonials5 from '../components/testimonials/IndexSectionTestimonials5';
import IndexSectionFaqs12 from '../components/faqs/IndexSectionFaqs12';
import IndexSectionCta6 from '../components/cta/IndexSectionCta6';
import IndexSectionFooters10 from '../components/footers/IndexSectionFooters10';

const Index: React.FC = () => {
  useEffect(() => {
    // Load custom component scripts after React components are mounted
    const script1 = document.createElement('script');
    script1.src =
      'js/global-9041.js';
    script1.async = true;
    document.head.appendChild(script1);
  }, []);

  return (
    <>
      <Head>
        <title></title>
        <link
          rel='icon'
          type='image/png'
          sizes='32x32'
          href='/shuffle-for-bootstrap.png'
        />
      </Head>
      <IndexSectionNavigations17 />
      <IndexSectionNavigations18 />
      <IndexSectionNewsletter19 />
      <IndexSectionHeaders16 />
      <IndexSectionNumbers4 />
      <IndexSectionLogos9 />
      <IndexSectionTeams13 />
      <IndexSectionTestimonials5 />
      <IndexSectionFaqs12 />
      <IndexSectionCta6 />
      <IndexSectionFooters10 />
    </>
  );
};

export default Index;

