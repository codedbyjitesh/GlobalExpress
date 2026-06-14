import React, { useEffect } from 'react';
import CardsDeck from '../components/CardsDeck';
import DetailsSection from '../components/DetailsSection';
import PaginationControls from '../components/PaginationControls';
import { useNavigation } from '../context/NavigationContext';

export default function Home() {
  const { initLayout } = useNavigation();

  useEffect(() => {
    const cleanup = initLayout();
    return cleanup;
  }, [initLayout]);

  return (
    <>
      <div className="indicator"></div>
      <CardsDeck />
      <DetailsSection />
      <PaginationControls />
      <div className="cover"></div>
    </>
  );
}
