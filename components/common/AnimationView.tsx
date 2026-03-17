import { motion, AnimatePresence } from "framer-motion";
import React, { ReactNode, CSSProperties } from "react";

// Define the animation types
type AnimationType =
  | "fadein"
  | "bottomToTop"
  | "topToBottom"
  | "leftToRight"
  | "rightToLeft";

interface AnimationViewProps {
  children: ReactNode;
  style?: CSSProperties;
  animation?: AnimationType;
  duration?: number;
  delay?: number;
  isVisible: boolean; // Determines whether the component is visible
}

const AnimationView: React.FC<AnimationViewProps> = ({
  children,
  style,
  animation = "fadein",
  duration = 0.5,
  delay = 0,
  isVisible,
}) => {
  // Define animation variants
  const variants = {
    fadein: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    bottomToTop: {
      initial: { y: "100vh", opacity: 0 },
      animate: { y: 0, opacity: 1 },
      exit: { y: "100vh", opacity: 0 }, // Reverse direction to bottom
    },
    topToBottom: {
      initial: { y: "-100vh", opacity: 0 },
      animate: { y: 0, opacity: 1 },
      exit: { y: "-100vh", opacity: 0 }, // Reverse direction to top
    },
    leftToRight: {
      initial: { x: "-100vw", opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: "-100vw", opacity: 0 }, // Reverse direction to left
    },
    rightToLeft: {
      initial: { x: "100vw", opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: "100vw", opacity: 0 }, // Reverse direction to right
    },
  };

  // Fallback to fadein if the animation type is invalid
  const selectedVariant = variants[animation] || variants.fadein;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          initial={selectedVariant.initial}
          animate={selectedVariant.animate}
          exit={selectedVariant.exit}
          transition={{
            duration: duration,
            delay: delay,
            ease: "easeInOut",
          }}
          style={style}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnimationView;
