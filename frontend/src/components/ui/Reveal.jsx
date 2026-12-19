import { useReducedMotion } from "framer-motion";
import { Zoom } from "react-awesome-reveal";

export default function Reveal({ children, className = "", delay = 0, x = 0, y = 28 }) {
  const reduceMotion = useReducedMotion();
  const direction = x < 0 ? "left" : x > 0 ? "right" : y < 0 ? "up" : "down";

  if (reduceMotion) return <div className={className}>{children}</div>;

  return <Zoom className={className} direction={direction} triggerOnce fraction={0.15} duration={850} delay={delay * 1000}>{children}</Zoom>;
}
