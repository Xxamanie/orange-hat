import React from 'react';
import { HomeGatewaySection, HomeHero, MissionStrip } from '../components/SiteSections';
import ImmersiveExperience from '../components/immersive/ImmersiveExperience';

const HomePage: React.FC = () => {
  return (
    <>
      <ImmersiveExperience />
      <HomeHero />
      <MissionStrip />
      <HomeGatewaySection />
    </>
  );
};

export default HomePage;
