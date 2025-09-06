import React from 'react';
import { ArrowDown, Mail, MapPin } from 'lucide-react';
import { mockData } from '../mock';

const Hero = () => {
  const { personal, about } = mockData;

  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="container">
        <div className="grid-container text-center">
          {/* Name and Title */}
          <div className="space-y-4">
            <div className="label-small">SOFTWARE ENGINEER</div>
            <h1 className="hero-title">
              {personal.name.split(' ')[0]}.<br />
              {personal.name.split(' ')[1]}
            </h1>
            <div className="text-big max-w-4xl mx-auto">
              {personal.title}
            </div>
          </div>

          {/* Location and Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-body">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{personal.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <a href={`mailto:${personal.email}`} className="hover-opacity">
                {personal.email}
              </a>
            </div>
          </div>

          {/* Description */}
          <div className="text-body max-w-3xl mx-auto opacity-80">
            {about.description}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#experience" className="btn-accent">
              View Experience
            </a>
            <a href="#projects" className="btn-primary">
              See Projects
            </a>
            <a href="#contact" className="btn-ghost">
              Get In Touch
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center animate-bounce">
            <ArrowDown size={24} className="opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;