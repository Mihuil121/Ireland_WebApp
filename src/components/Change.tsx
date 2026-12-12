'use client';
import { AnimatePresence, motion } from 'framer-motion';

interface SectionSwapProps {
  sectionKey: string;
  children: React.ReactNode;
}

const SectionSwap: React.FC<SectionSwapProps> = ({ sectionKey, children }) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={sectionKey}
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 60 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default SectionSwap;
