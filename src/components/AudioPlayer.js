"use client";
import { useRef, useState } from "react";
import { MdReplay10, MdForward10 } from "react-icons/md";

export default function AudioPlayer({ audioLink, book }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  function handleLoadedMetadata() {
    setDuration(audioRef.current.duration);
  }

  function handlePlayPause() {
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }

  function handleTimeUpdate() {
    setCurrentTime(audioRef.current.currentTime);
  }

  function handleSkipForward() {
    audioRef.current.currentTime = Math.min(
      audioRef.current.currentTime + 10,
      audioRef.current.duration,
    );
  }

  function handleSkipBackward() {
    audioRef.current.currentTime = Math.max(
      audioRef.current.currentTime - 10,
      0,
    );
  }

  function handleSeek(event) {
    const newTime = Number(event.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  return (
    <div className="audio-player">
      <div className="audio-player__book">
        <img src={book.imageLink} alt={book.title} />
        <div>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={audioLink}
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onDurationChange={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
      />
      <div className="audio-player__controls">
        <button
          className="audio-player__skip"
          onClick={handleSkipBackward}
          aria-label="Skip backward 10 seconds"
        >
          <MdReplay10 className="audio-player__skip-icon" />
        </button>

        <button
          className="audio-player__play"
          onClick={handlePlayPause}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <span
            className={
              isPlaying ? "audio-player__pause-icon" : "audio-player__play-icon"
            }
          />
        </button>

        <button
          className="audio-player__skip"
          onClick={handleSkipForward}
          aria-label="Skip forward 10 seconds"
        >
          <MdForward10 className="audio-player__skip-icon" />
        </button>
      </div>

      <div className="player__progress">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleSeek}
          style={{
            "--progress": `${duration ? (currentTime / duration) * 100 : 0}%`,
          }}
        />
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}
