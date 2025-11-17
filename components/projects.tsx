'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const projects = [
  {
    title: 'Trinetra Security Project',
    description: 'Cybersecurity research initiative focusing on advanced threat detection, vulnerability analysis, and system defense mechanisms.',
    tech: ['Python', 'Security Research', 'System Design'],
    image: '/assets/images/project1.jpg',
    link: 'https://github.com/codingguru2221',
    color: 'from-red-500/20 to-orange-500/20',
  },
  {
    title: 'Full-Stack Web Application',
    description: 'Modern web application with React frontend and Node.js backend. Featuring real-time data sync and responsive design.',
    tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
    image: '/assets/images/project2.jpg',
    link: 'https://github.com/codingguru2221',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'Open Source Contributions',
    description: 'Active contributor to various open-source projects. Expertise in JavaScript, TypeScript, and collaborative development.',
    tech: ['JavaScript', 'TypeScript', 'Git'],
    image: '/assets/images/project3.jpg',
    link: 'https://github.com/codingguru2221',
    color: 'from-purple-500/20 to-pink-500/20',
  },
];

export default function Projects() {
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
    <section ref={ref} id="projects" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Featured Projects</h2>
        <p className="text-muted-foreground mb-16 text-lg">Explore my latest work and contributions</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`transform transition-all duration-1000 ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="group h-full rounded-2xl overflow-hidden bg-card/50 border border-accent/10 backdrop-blur-sm hover:border-accent/40 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer">
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60`} />
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500 relative z-10"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `/placeholder.svg?height=224&width=400&query=${encodeURIComponent(project.title)}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full border border-accent/20 hover:bg-accent/20 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4">
                    <span className="inline-flex items-center text-accent font-semibold text-sm group-hover:gap-2 gap-1 transition-all duration-300">
                      View Project
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-accent/5 to-transparent border border-accent/20 backdrop-blur-sm text-center">
          <p className="text-muted-foreground mb-4 text-lg">Want to explore more of my work?</p>
          <a
            href="https://github.com/codingguru2221"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-accent/15 text-accent font-semibold rounded-full border border-accent/30 hover:bg-accent/25 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:scale-105"
          >
            Visit My GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
