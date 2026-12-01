
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Heart, Music, Music2 } from "lucide-react";

import Envelope from "./components/Envelope";
import Countdown from "./components/Countdown";
import "./App.css";

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const openInvitation = async () => {
    setIsOpened(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Lecture audio impossible", error);
      }
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Lecture audio impossible", error);
      }
    }
  };

  return (
    <main className="wedding-page">

      <audio
        ref={audioRef}
        src="/music/wedding-song.mp3"
        loop
      />

      <AnimatePresence mode="wait">

        {!isOpened ? (
          <motion.section
            key="envelope"
            className="opening-screen"
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <Envelope onOpen={openInvitation} />
          </motion.section>
        ) : (
          <motion.section
            key="invitation"
            className="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <button
              className="music-button"
              onClick={toggleMusic}
              aria-label="Activer ou désactiver la musique"
            >
              {isPlaying ? <Music /> : <Music2 />}
            </button>

            <div className="invitation-content">

              <h1>Nous nous marions</h1>

              <Heart className="heart-icon" />

              <div className="couple-names">
                <span>Dina</span>
                <span className="and">&</span>
                <span>Manda</span>
              </div>

              <img
                src="/images/couple.png"
                alt="Dina et Manda"
                className="couple-photo"
              />

              <p className="invitation-message">
                Le bonheur n'est réel que lorsqu'il est partagé.
                Nous serions heureux de vous compter parmi nous
                pour célébrer notre amour.
              </p>

              <div className="date-section">
                <span className="date-line"></span>
                <h2>26 Décembre 2026</h2>
                <span className="date-line"></span>
              </div>

              <p className="section-title">
                NOTRE GRAND JOUR APPROCHE
              </p>

              <Countdown />

              <div className="event-section">
                <h2>La cérémonie</h2>
                <MapPin />
                <p>15h: Commune Anosy Avaratra</p>
                <p>16h30: Chapelle Don Orion Antsofinondry</p>
                <p> ou EKAR Soavinimerina</p>
              </div>

              <div className="event-section">
                <h2>La réception</h2>
                <MapPin />
                <p>Espace Eldorado Évènements</p>
                <p>Soavinimerina</p>
              </div>

              <a
                className="map-button"
                href="https://www.google.com/maps/search/?api=1&query=Commune+Anosy+Avaratra"
                target="_blank"
                rel="noreferrer"
              >
                Voir la localisation
              </a>

              <footer>
                Avec tout notre amour,
                <h2>Dina & Manda</h2>
                <Heart />
              </footer>

            </div>
          </motion.section>
        )}

      </AnimatePresence>
    </main>
  );
}

export default App;
