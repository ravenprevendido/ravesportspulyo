'use client';

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import './loading.css';

export default function LoadingPage() {
  const router = useRouter();
  const audioRef = useRef(null);
  const [showRaven, setShowRaven] = useState(true);
  const [showR, setShowR] = useState(false);
  const [hideR, setHideR] = useState(false);

  useEffect(() => {
    // play sound
    audioRef.current?.play().catch(() => {
      // auto-play failed (browsers restrict it), can be ignored silently
    });

    // Raven appears for 2s then disappears
    const t1 = setTimeout(() => setShowRaven(false), 2000);

    // R appears
    const t2 = setTimeout(() => setShowR(true), 2200);

    // R disappears with effect
    const t3 = setTimeout(() => setHideR(true), 4200);

    // Redirect
    const t4 = setTimeout(() => router.push('/home'), 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [router]);

  return (
    <div className="loading-container">
      {showRaven && (
        <img src="/raven.png" alt="raven" className="bird fade-in-out" />
      )}
      {showR && (
        <div className={`r-letter ${hideR ? 'dust-out' : 'animate-r'}`}>
          R
        </div>
      )}
      <audio ref={audioRef} src="/ravensound.mp3" />
    </div>
  );
}
