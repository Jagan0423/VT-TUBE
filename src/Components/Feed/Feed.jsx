import React, { useEffect, useState, useCallback } from 'react';
import './Feed.css';
import { Link } from 'react-router-dom';
import moment from 'moment';
import { API_KEY, value_converter } from '../../data';

const Feed = ({ category }) => {
  const [data, setData] = useState([]);

  // ✅ useCallback prevents recreation on every render
  const fetchData = useCallback(async () => {
    try {
      const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
      const response = await fetch(videoList_url);
      const json = await response.json();
      setData(json.items || []);
    } catch (error) {
      console.error('Error fetching videos:', error);
    }
  }, [category]); // ✅ category is a dependency

  // ✅ useEffect runs when category changes
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="feed">
      {data.map((item) => (
        <Link
          to={`/video/${item.snippet.categoryId}/${item.id}`}
          className="card"
          key={item.id}
        >
          <img
            src={item.snippet?.thumbnails?.medium?.url}
            alt={item.snippet?.title || 'Video thumbnail'}
          />
          <h2>{item.snippet?.title}</h2>
          <h3>{item.snippet?.channelTitle}</h3>
          <p>
            {value_converter(item.statistics?.viewCount)} views &bull;{' '}
            {moment(item.snippet?.publishedAt).fromNow()}
          </p>
        </Link>
      ))}
    </div>
  );
};

export default Feed;
