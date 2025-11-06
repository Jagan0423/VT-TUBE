import React from 'react';
import './Video.css';
import PlayVideo from '../../Components/PlayVideo/PlayVideo';
import Recommended from '../../Components/Recommended/Recommended';
import { useParams } from 'react-router-dom'; // ✅ import useParams

const Video = () => {
  const { videoId, categoryId } = useParams(); // ✅ corrected hook name

  return (
    <div className="play-container">
      <PlayVideo videoId={videoId} />
      <Recommended categoryId={categoryId} /> {/* ✅ pass categoryId if needed */}
    </div>
  );
};

export default Video;
