"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const POSTER = "/assets/media/ship-poster.jpg";

/** Hero play button + modal dialog with the HD clip. */
export function VideoButton() {
  const dlg = useRef<HTMLDialogElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const d = dlg.current;
    if (!d || typeof d.showModal !== "function") {
      setSupported(false);
      return;
    }
    const onClose = () => {
      vid.current?.pause();
      btn.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const open = () => {
    dlg.current?.showModal();
    vid.current?.play().catch(() => {});
  };

  return (
    <>
      <button
        ref={btn}
        type="button"
        className="scene-toggle"
        aria-haspopup="dialog"
        aria-label="Play video: a container ship under way"
        hidden={!supported}
        onClick={open}
      >
        <Icon name="play" />
      </button>
      <dialog
        ref={dlg}
        className="video-dialog"
        aria-label="Video: a container ship under way"
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
      >
        <button type="button" className="video-close" aria-label="Close video" onClick={() => dlg.current?.close()}>
          <Icon name="x" />
        </button>
        <video ref={vid} controls playsInline preload="none" poster={POSTER}>
          <source src="/assets/media/ship-1280.mp4" type="video/mp4" />
        </video>
      </dialog>
    </>
  );
}

/** Muted loop in the shipping band; plays only while on screen, never under reduced motion. */
export function BandVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.removeAttribute("autoplay");
      v.pause();
      return;
    }
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className="band-video" autoPlay muted loop playsInline preload="metadata" poster={POSTER} aria-hidden="true">
      <source src="/assets/media/ship-loop-960.mp4" type="video/mp4" />
    </video>
  );
}
