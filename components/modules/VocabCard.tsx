"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { VocabItem } from "@/lib/parsers";

export const VocabCard = ({ item }: { item: VocabItem }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="h-48 w-full cursor-pointer perspective-1000"
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        className="relative w-full h-full rounded-2xl shadow-md transition-all duration-500 transform-style-3d"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Front */}
        <div className="absolute w-full h-full bg-white rounded-2xl flex flex-col items-center justify-center p-4 backface-hidden border-2 border-kawaii-secondary">
          <h3 className="text-2xl font-bold text-kawaii-text">{item.Word}</h3>
          <p className="text-sm text-gray-400 mt-2 italic">
            {item.Type || "noun"}
          </p>
          <p className="mobile-hint text-xs text-gray-300 mt-4 animate-pulse">
            Tap to flip
          </p>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full bg-kawaii-primary rounded-2xl flex flex-col items-center justify-center p-4 backface-hidden rotate-y-180 text-white">
          <h4 className="text-xl font-bold text-center">{item.Meaning}</h4>
          {item.Example && (
            <p className="text-sm mt-3 opacity-90 text-center italic">
              "{item.Example}"
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};
