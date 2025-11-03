"use client"
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

interface BentoItemType {
  id: number;
  title: string;
  span: string;
  route: string;
}

interface InteractiveBentoGalleryProps {
  bentoItems: BentoItemType[]
  title: string
  subtitle: string
}

const InteractiveBentoGallery: React.FC<InteractiveBentoGalleryProps> = ({ bentoItems, title, subtitle }) => {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col p-2 relative z-10 bg-transparent">
      <div className="mb-2 text-center py-2">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-foreground leading-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-sm sm:text-base md:text-lg text-muted-foreground font-playfair"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {subtitle}
        </motion.p>
      </div>
      
      <motion.div
        className="flex-1 flex flex-col gap-0"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.06 }
          }
        }}
      >
        {bentoItems.map((item, index) => (
          <motion.div
            key={item.id}
            className="flex-1 cursor-pointer bg-transparent flex items-center justify-center p-2"
            onClick={() => navigate(item.route)}
            onHoverStart={() => setHoveredId(item.id)}
            onHoverEnd={() => setHoveredId(null)}
            variants={{
              hidden: { scale: 0.8, opacity: 0 },
              visible: {
                scale: 1,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: index * 0.04
                }
              }
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.h3 
              className="font-playfair font-bold text-foreground text-center leading-none text-3xl md:text-5xl"
              animate={{ 
                scale: hoveredId === item.id ? 1.5 : 1,
              }}
              transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 15 }}
            >
              {item.title}
            </motion.h3>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default InteractiveBentoGallery
