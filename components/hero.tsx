'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-32 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text */}
        <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-accent text-sm font-semibold tracking-widest uppercase">Welcome to my portfolio</p>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
                Veerendra Vishwakarma
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              Full-stack Developer & Security Researcher
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Crafting elegant solutions that bridge design and functionality. Passionate about creating seamless digital experiences and exploring cybersecurity frontiers.
            </p>
            <div className="flex gap-4 pt-8">
              <a
                href="#projects"
                className="px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent/10 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>

        {/* Right side - Image */}
        <div className={`relative transform transition-all duration-1000 ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* 3D Card Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl transform rotate-3 -z-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-2xl transform -rotate-2 -z-10" />
            
            <div className="relative rounded-2xl overflow-hidden border border-accent/20 shadow-2xl transform hover:scale-105 transition-transform duration-500">
              {!imageError ? (
                <img
                  src="https://media.licdn.com/dms/image/v2/D4D03AQGJPcfz3Rrysg/profile-displayphoto-scale_400_400/B4DZoQV.4jJMAg-/0/1761210794594?e=1764806400&v=beta&t=5JRk3CosYHPimSPxBnu6f5aa3y0KredKwsJpvLrM3Yk"
                  alt="Veerendra Vishwakarma"
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-accent text-sm font-semibold">Upload Your Image</p>
                    <p className="text-muted-foreground text-xs mt-2">Add headshot.jpg to public/assets/images/</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
