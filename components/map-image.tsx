import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";

export default function MapImage() {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    let { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className="group h-80 relative rounded-xl border border-white/10 bg-sky-400 p-1 shadow-2xl"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(2, 132, 199, 0.8),
              transparent 80%
            )
          `,
        }}
      />
      <div
        className="bg-cover h-full w-full rounded-md"
        style={{
          backgroundImage: `url('/image/map.png')`,
          position: "relative",
          zIndex: 1,
        }}
      ></div>
    </div>
  );
}
