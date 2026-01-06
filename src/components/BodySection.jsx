import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import books from "../assets/books.jpg";

gsap.registerPlugin(ScrollTrigger);

const BodySection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Hide elements initially
    gsap.set(imageRef.current, { opacity: 0, x: -50 });
    gsap.set(textRef.current.children, { opacity: 0, y: 30 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    });

    tl.to(imageRef.current, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
    }).to(
      textRef.current.children,
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.6,
        ease: "power2.out",
      },
      "-=0.4"
    );
  }, []);

  return (
    <section ref={sectionRef} className="mt-24 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center">
        
        {/* Image side */}
        <div
          ref={imageRef}
          className="px-6 md:px-16 py-8 flex justify-center"
        >
          <img
            src={books}
            alt="Books and knowledge"
            className="w-full max-w-xl rounded-xl shadow-lg"
          />
        </div>

        {/* Text side */}
        <div
          ref={textRef}
          className="px-6 md:px-16 py-8 text-lg text-gray-700 space-y-4"
        >
          <p className="text-2xl font-semibold text-gray-900">
            Where curiosity becomes understanding.
          </p>

          <p>
            Reading physics and science is not about memorizing formulas,
            but about learning how the universe quietly explains itself.
          </p>

          <p>
            Coding transforms ideas into experiments, research turns
            questions into clarity, and books shape the way we think.
          </p>

          <p className="italic text-gray-500">
            Logic, imagination, and discovery — together.
          </p>
        </div>

      </div>
    </section>
  );
};

export default BodySection;
