"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { useLanguage } from "./LanguageProvider";
import { Volume2, VolumeX, Music } from "lucide-react";

export function MusicPlayer() {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  const togglePlay = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        setIsLoading(true);
        try {
          // Cargar el audio si no está cargado
          if (audioRef.current.readyState < 2) {
            audioRef.current.load();
          }
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Error playing music:", error);
          alert(t.ui.music.error);
        } finally {
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="none">
        <source src="/sounds/salsa-mix-fiesta.mp3" type="audio/mpeg" />
      </audio>

      <Button
        onClick={togglePlay}
        size="icon"
        className="fixed bottom-24 right-7 z-40 h-12 w-12 rounded-full border border-white/40 bg-[var(--night)] text-white shadow-lg hover:bg-primary"
        aria-label={isPlaying ? t.ui.music.pause : t.ui.music.play}
      >
        {isLoading ? (
          <Music className="h-5 w-5 animate-spin" />
        ) : isPlaying ? (
          <Volume2 className="h-5 w-5" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </Button>
    </>
  );
}
