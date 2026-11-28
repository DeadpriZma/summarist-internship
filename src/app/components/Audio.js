"use client";

import { useEffect, useState, useRef } from "react";

export default function AudioDuration({
  audioLink,
  showPlayer = false,
  showDuration = true,
}) {
  const [duration, setDuration] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new window.Audio(audioLink);

    const handleLoaded = () => {
      const minutes = Math.floor(audio.duration / 60);
      const seconds = Math.floor(audio.duration % 60);

      setDuration(`${minutes}:${String(seconds).padStart(2, "0")}`);
    };

    audio.addEventListener("loadedmetadata", handleLoaded);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoaded);
      audio.src = "";
    };
  }, [audioLink]);

  useEffect(() => {
  const player = audioRef.current;

  return () => {
    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
    }
  };
}, []);

  return (
    <div>
      <p>{showDuration && duration}</p>

      {showPlayer && (
        <audio ref={audioRef} controls className="w-full">
          <source src={audioLink} type="audio/mpeg" />
        </audio>
      )}
    </div>
  );
}