import { useEffect, useRef } from "react";
import gsap from "gsap";

const TextIntro = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const chars = textRef.current.querySelectorAll("span");

    gsap.fromTo(
      chars,
      { opacity: 0 },
      {
        opacity: 1,
        stagger: 0.1, // typing speed
        duration: 0.1,
        ease: "power1.out",
      }
    );
  }, []);

  const text = "Welcome to my page";

  return (
    <h1 className="text-3xl md:text-5xl font-bold text-amber-50">
      <span ref={textRef}>
        {text.split("").map((char, index) => (
          <span key={index}>{char === " " ? "\u00A0" : char}</span>
        ))}
      </span>
    </h1>
  );
};

export default TextIntro;
