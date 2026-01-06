import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TextIntro from "../components/TextIntro";
import bird from "../assets/bird.jpg";
import BodySection from "../components/BodySection";
import { posts } from "../data/posts";
import BlogCard from "../components/BlogCard";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const blogSectionRef = useRef(null);
  const blogCardsRef = useRef([]);

  useEffect(() => {
    // Hide blog cards initially
    gsap.set(blogCardsRef.current, { opacity: 0, y: 40 });

    // Animate cards on scroll
    gsap.to(blogCardsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: blogSectionRef.current,
        start: "top 80%",
        once: true,
      },
    });
  }, []);

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] w-full overflow-hidden">
        
        {/* Background Image */}
        <img
          src={bird}
          alt="Bird background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="px-4 sm:px-8 md:px-16 max-w-xl mt-10 text-left md:mt-60 md:mx-80">
            <TextIntro />

            <p className="mt-4 sm:mt-6 text-gray-200 text-sm sm:text-base">
              A space for research, poetry, prose, and thoughtful writing.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BODY SECTION ================= */}
      <section>
        <BodySection />
      </section>

      {/* ================= BLOG PREVIEW SECTION ================= */}
      <section
        ref={blogSectionRef}
        className="mt-24 bg-gray-50 py-20"
      >
        <div className="px-6 max-w-7xl mx-auto">
          
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Latest Writings
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {posts.map((post, index) => (
              <div
                key={post.id}
                ref={(el) => (blogCardsRef.current[index] = el)}
              >
                <BlogCard post={post} />
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;
