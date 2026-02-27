"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!headlineRef.current || !statsRef.current || !imageRef.current) return;

    gsap.from(headlineRef.current.children, {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(statsRef.current.children, {
      y: 30,
      opacity: 0,
      stagger: 0.2,
      delay: 0.5,
      duration: 1,
      ease: "power3.out"
    });

    gsap.to(imageRef.current, {
      x: 400,
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 80%",
        end: "top 30%",
        scrub: true
      }
    });
  }, []);

  return (
    <main className="bg-black text-white">
      <section className="min-h-screen flex flex-col items-center justify-center">
        <h1 ref={headlineRef} className="text-5xl tracking-[0.5em] font-bold flex gap-2">
          {"WELCOME ITZFIZZ".split("").map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </h1>

        <div ref={statsRef} className="mt-10 flex gap-10 text-center">
          <div>
            <h2 className="text-3xl font-bold">90%</h2>
            <p>Increase in Performance</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">75%</h2>
            <p>Faster Processing</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">100%</h2>
            <p>Customer Satisfaction</p>
          </div>
        </div>
      </section>

      <section className="min-h-screen flex items-center justify-center">
        <img
          ref={imageRef}
          src="https://via.placeholder.com/300"
          className="w-72"
          alt="Car"
        />
      </section>
    </main>
  );
}