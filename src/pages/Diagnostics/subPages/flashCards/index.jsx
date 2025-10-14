import React from 'react';
import StudySessions from './features/studySessions';
import Banner from '../../../../components/banner';
import FcCenter from './features/fcCenter';
import StudyModes from './features/studyModes';

const FlashCards = () => (
  <div>
    <Banner tagLine={`Flash Cards`} title={`Flash Card Learning Center for Beer Industry Mastery`} pageName={`Flash Cards`} />
    <FcCenter />
    <StudyModes />
    <StudySessions />
  </div>
);

export default FlashCards;
