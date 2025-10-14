import React from 'react';
import Banner from '../../../../components/banner';
import VideoLibrary from './features/videoLibrary';
import VideoStatics from './features/videoStatics';

const VideoLibraryPage = () => {
  return (
    <div>
      <Banner tagLine={`Video Library`} title={`Discover Beer's Journey Through Film & Footage`} pageName={`Video Library`} parentPage={`Resources`} />
      <VideoLibrary />
      <VideoStatics />
    </div>
  );
};

export default VideoLibraryPage;
