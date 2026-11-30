
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Envelope({ onOpen }) {
  return (
    <div className="envelope-container">
        <div className="floral-decoration floral-top-left">❀</div>
        <div className="floral-decoration floral-top-right">✿</div>
        <div className="floral-decoration floral-bottom-left">✿</div>
        <div className="floral-decoration floral-bottom-right">❀</div>
      <p className="envelope-subtitle">
        Une invitation spéciale
      </p>

      <motion.div
        className="envelope-wrapper"
        onClick={onOpen}
        whileHover={{ scale: 1.04, y: -5 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="envelope">
          <div className="envelope-letter">
            <span>Dina & Manda</span>
            <small>26.12.2026</small>
          </div>

          <div className="envelope-back"></div>
          <div className="envelope-flap"></div>
          <div className="envelope-front"></div>

          <div className="envelope-seal">
            <span>D&M</span>
            <Heart size={17} />
          </div>
        </div>
      </motion.div>

      <p className="envelope-instruction">
        CLIQUEZ POUR DÉCOUVRIR VOTRE INVITATION
      </p>
    </div>
  );
}
