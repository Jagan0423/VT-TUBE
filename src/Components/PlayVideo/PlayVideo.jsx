import React, { useEffect, useState } from 'react';
import './PlayVideo.css';
import like from '../../assets/like.png';
import dislike from '../../assets/dislike.png';
import share from '../../assets/share.png';
import save from '../../assets/save.png';
import user_profile from '../../assets/user_profile.jpg';
import { API_KEY, value_converter } from '../../data';
import moment from 'moment';
import { useParams } from 'react-router-dom';

const PlayVideo = () => {
  const { videoId } = useParams();

  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);
  const [subscribed, setSubscribed] = useState(false); // ✅ subscribe button state

  // Fetch all YouTube data
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        // 🎥 Fetch video details
        const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;
        const videoRes = await fetch(videoDetails_url);
        const videoJson = await videoRes.json();
        const videoInfo = videoJson.items?.[0];
        setApiData(videoInfo);

        if (videoInfo?.snippet?.channelId) {
          // 📺 Fetch channel info
          const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${videoInfo.snippet.channelId}&key=${API_KEY}`;
          const channelRes = await fetch(channelData_url);
          const channelJson = await channelRes.json();
          setChannelData(channelJson.items?.[0]);
        }

        // 💬 Fetch comments
        const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&maxResults=50&videoId=${videoId}&key=${API_KEY}`;
        const commentRes = await fetch(comment_url);
        const commentJson = await commentRes.json();
        setCommentData(commentJson.items || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchAllData();
  }, [videoId]);

  // ✅ Handle subscribe button
  const handleSubscribe = () => setSubscribed(prev => !prev);

  return (
    <div className="play-video">
      {/* 🎥 Video Player */}
      <iframe
        title={`YouTube video ${videoId}`}
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>

      {/* 📝 Video Title */}
      <h3>{apiData?.snippet?.title || 'Loading title...'}</h3>

      {/* 📊 Video Info */}
      <div className="play-video-info">
        <p>
          {apiData ? value_converter(apiData.statistics?.viewCount) : '0'} Views •{' '}
          {apiData ? moment(apiData.snippet?.publishedAt).fromNow() : ''}
        </p>
        <div>
          <span>
            <img src={like} alt="like" />
            {apiData ? value_converter(apiData.statistics?.likeCount) : 0}
          </span>
          <span>
            <img src={dislike} alt="dislike" /> 2
          </span>
          <span>
            <img src={share} alt="share" /> Share
          </span>
          <span>
            <img src={save} alt="save" /> Save
          </span>
        </div>
      </div>

      <hr />

      {/* 👤 Channel Info */}
      <div className="publisher">
        <img
          src={channelData?.snippet?.thumbnails?.default?.url || user_profile}
          alt="Channel Logo"
        />
        <div>
          <p>{apiData?.snippet?.channelTitle || 'Loading...'}</p>
          <span>
            {channelData
              ? value_converter(channelData.statistics?.subscriberCount)
              : '0'}{' '}
            Subscribers
          </span>
        </div>
        <button
          onClick={handleSubscribe}
          className={subscribed ? 'subscribed' : ''}
        >
          {subscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      </div>

      {/* 💬 Description & Comments */}
      <div className="vid-description">
        <p>
          {apiData?.snippet?.description
            ? apiData.snippet.description.slice(0, 250)
            : 'Loading description...'}
        </p>

        <h4>
          {apiData ? value_converter(apiData.statistics?.commentCount) : 0} Comments
        </h4>

        {/* 🗨️ Render Comments */}
        {commentData.length > 0 ? (
          commentData.map((item, index) => {
            const comment = item.snippet.topLevelComment.snippet;
            return (
              <div key={index} className="comment">
                <img
                  src={comment.authorProfileImageUrl || user_profile}
                  alt="User"
                />
                <div>
                  <h3>
                    {comment.authorDisplayName}{' '}
                    <span>{moment(comment.publishedAt).fromNow()}</span>
                  </h3>
                  <p>{comment.textDisplay}</p>
                  <div className="comment-action">
                    <img src={like} alt="like" />
                    <span>{value_converter(comment.likeCount)}</span>
                    <img src={dislike} alt="dislike" />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p>Loading comments...</p>
        )}
      </div>
    </div>
  );
};

export default PlayVideo;
