"use client"
import { useEffect, useState } from "react";

export default function BookDuration({ audioLink }) {
    const[duration, setDuration] = useState(null);

  useEffect(() => {
    const audio = new Audio(audioLink);
    audio.preload = "metadata";
    const handleLoadedMetadata = () => {
     const minutes = Math.floor(audio.duration / 60);
     const seconds = Math.floor(audio.duration % 60);

     setDuration(`${minutes}:${String(seconds).padStart(2, "0")}`);
    };
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [audioLink]);

  return <span>{duration ?? "--:--"}</span>;
}
