import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";

export default function MapFrame() {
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
      <iframe
        className="h-full w-full rounded-md"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d636.6304985088863!2d100.57090076669508!3d13.845906907816701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29ce08d294265%3A0xb6124cce024b954f!2z4Lit4Liy4LiE4Liy4Lij4Lin4Li04LiX4Lii4Liy4Lio4Liy4Liq4LiV4Lij4LmM4LiB4Liy4Lii4Lig4Liy4LieIDQ1IOC4m-C4tSBLaHdhZW5nIExhdCBZYW8sIEtoZXQgQ2hhdHVjaGFrLCBLcnVuZyBUaGVwIE1haGEgTmFraG9uIDEwOTAw!5e0!3m2!1sen!2sth!4v1717516934909!5m2!1sen!2sth"
        style={{
          border: 0,
          position: "relative",
          zIndex: 1,
        }}
        aria-hidden="false"
        tabIndex={0}
      ></iframe>
    </div>
  );
}
