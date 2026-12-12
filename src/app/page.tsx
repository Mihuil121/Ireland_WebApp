'use client';

import { useSelector } from 'react-redux';
import type { RootState } from '@/Store/store';
import SectionSwap from '@/components/Change';
import SerchMenu from '@/components/head/SerchMenu';
import Main from '@/components/bodyMain/Main';
import CityMain from '@/components/bodyCity/CityMain';
import SectionPage from '@/components/sections/SectionPage';
import Footer from '@/components/footer/Footer';

const contentSections = ['geography', 'history', 'culture', 'guide', 'places', 'blog'];

export default function Home() {
  const activeSection = useSelector(
    (state: RootState) => state.counter.activeSection,
  );

  const renderSection = () => {
    if (activeSection === 'city') return <CityMain />;
    if (contentSections.includes(activeSection)) {
      return <SectionPage id={activeSection} />;
    }
    return <Main />;
  };

  return (
    <>
      <SerchMenu />
      <SectionSwap sectionKey={activeSection}>{renderSection()}</SectionSwap>
      <Footer />
    </>
  );
}
