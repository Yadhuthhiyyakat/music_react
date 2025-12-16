import React, { useState, useRef, useEffect } from 'react';
// Import the specific icons from the library
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';
import './App.css';

const songs = [
  {
    title: "Midnight City",
    artist: "M83",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop"
  },
  {
    title: "Starboy",
    artist: "The Weeknd",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop"
  }
];

const App = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.5);

  const audioRef = useRef(new Audio(songs[trackIndex].src));
  const intervalRef = useRef();

  const currentTrack = songs[trackIndex];

  // Logic: Handle Track Switching
  useEffect(() => {
    audioRef.current.pause();
    audioRef.current = new Audio(currentTrack.src);
    audioRef.current.volume = volume;

    audioRef.current.onloadedmetadata = () => {
      setDuration(audioRef.current.duration);
    };

    if (isPlaying) {
      audioRef.current.play();
      startTimer();
    }
  }, [trackIndex]);

  // Logic: Handle Play/Pause
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
      startTimer();
    } else {
      audioRef.current.pause();
      clearInterval(intervalRef.current);
    }
  }, [isPlaying]);

  const startTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.ended) skipNext();
    }, 1000);
  };

  const skipNext = () => setTrackIndex((prev) => (prev + 1) % songs.length);
  const skipPrev = () => setTrackIndex((prev) => (prev - 1 + songs.length) % songs.length);

  const formatTime = (time) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="player-wrapper">
      <div className={`player-card ${isPlaying ? 'playing' : ''}`}>
        
        <div className="album-art-container">
          <img src={currentTrack.cover} alt="Cover" className="album-art" />
        </div>

        <div className="song-info">
          <h1 className="song-title">{currentTrack.title}</h1>
          <p className="song-artist">{currentTrack.artist}</p>
        </div>

        <div className="progress-container">
          <input 
            type="range" 
            className="progress-bar" 
            value={currentTime} 
            max={duration || 0} 
            onChange={(e) => {
              audioRef.current.currentTime = e.target.value;
              setCurrentTime(e.target.value);
            }} 
          />
          <div className="time-info">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="controls">
          <button onClick={skipPrev} className="control-btn">
            <SkipBack size={32} />
          </button>
          
          <button onClick={() => setIsPlaying(!isPlaying)} className="control-btn play-pause-btn">
            {/* Conditional Rendering for Play/Pause Icons */}
            {isPlaying ? (
              <Pause size={32} fill="white" />
            ) : (
              <Play size={32} fill="white" style={{ marginLeft: '4px' }} />
            )}
          </button>

          <button onClick={skipNext} className="control-btn">
            <SkipForward size={32} />
          </button>
        </div>

        <div className="volume-container">
          <Volume2 size={20} color="#94a3b8" />
          <input 
            type="range" 
            className="volume-slider" 
            min="0" max="1" step="0.01" 
            value={volume} 
            onChange={(e) => {
              const val = e.target.value;
              setVolume(val);
              audioRef.current.volume = val;
            }} 
          />
        </div>
      </div>
    </div>
  );
};

export default App;
