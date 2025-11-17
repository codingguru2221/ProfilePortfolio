'use client';

import { useEffect, useRef, useState } from 'react';

export default function About() {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="relative py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className={`transform transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate full-stack developer with a keen interest in building scalable applications and exploring the intersection of security and development. My journey in tech has been driven by curiosity and a commitment to writing clean, maintainable code.
              </p>
              <p>
                Currently working on Trinetra, a cybersecurity research project, while continuously exploring new technologies and best practices in web development.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-card/50 border border-accent/10 backdrop-blur-sm hover:border-accent/30 transition-all duration-300 transform hover:translate-y-[-4px]">
                <h3 className="text-xl font-semibold text-foreground mb-3">🎯 Focus Areas</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Full-stack web development</li>
                  <li>• Cybersecurity research</li>
                  <li>• Cloud infrastructure</li>
                  <li>• Performance optimization</li>
                </ul>
              </div>
              
              <div className="p-6 rounded-xl bg-card/50 border border-accent/10 backdrop-blur-sm hover:border-accent/30 transition-all duration-300 transform hover:translate-y-[-4px]">
                <h3 className="text-xl font-semibold text-foreground mb-3">🚀 Approach</h3>
                <p className="text-muted-foreground">
                  I believe in writing code that's not just functional, but beautiful and maintainable. Every project is an opportunity to learn and grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
