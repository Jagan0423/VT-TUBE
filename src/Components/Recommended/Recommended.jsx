import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './Recommended.css';
import { API_KEY, value_converter } from '../../data';

const Recommended = ({ categoryId }) => {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ useCallback to avoid recreation on every render
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const relatedVideo_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${categoryId}&key=${API_KEY}`;
      const response = await fetch(relatedVideo_url);
      const data = await response.json();
      setApiData(data.items || []);
    } catch (error) {
      console.error('Error fetching videos:', error);
      setApiData([]);
    } finally {
      setLoading(false);
    }
  }, [categoryId]);

  // ✅ Safe useEffect dependency
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return <div className="recommended">Loading recommended videos...</div>;
  }

  if (!apiData.length) {
    return <div className="recommended">No videos found in this category.</div>;
  }

  return (
    <div className="recommended">
      {apiData.map((item, index) => (
        <Link
          to={`/video/${item.snippet?.categoryId || categoryId}/${item.id}`}
          className="side-video-list"
          key={item.id || index}
        >
          <img
            src={item.snippet?.thumbnails?.medium?.url || ''}
            alt={item.snippet?.title || 'Video thumbnail'}
          />
          <div className="vid-info">
            <h4>{item.snippet?.title || 'Untitled Video'}</h4>
            <p>{item.snippet?.channelTitle || 'Unknown Channel'}</p>
            <p>{value_converter(item.statistics?.viewCount)} views</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Recommended;
