import React from 'react';
import { ArrowDown, Mail, MapPin, Globe, Zap, Database, Monitor, ArrowRight } from 'lucide-react';
import { mockData } from '../mock';

const Hero = () => {
  const { personal, about } = mockData;

  const architectureFlow = [
    { icon: Globe, label: "User", detail: "HTTPS Request" },
    { icon: Zap, label: "CloudFront", detail: "Global CDN" },
    { icon: Database, label: "S3 Bucket", detail: "Static Files" },
    { icon: Monitor, label: "Your Browser", detail: "React App" }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="container">
        <div className="grid-container">
          {/* Name and Title */}
          <div className="text-center space-y-4 mb-12">
            <div className="label-small">SOFTWARE ENGINEER</div>
            <h1 className="hero-title">
              {personal.name.split(' ')[0]}.<br />
              {personal.name.split(' ')[1]}
            </h1>
            <div className="text-big max-w-4xl mx-auto">
              {personal.title}
            </div>
          </div>

          {/* Architecture Showcase */}
          <div className="mb-12">
            <div className="label-small text-center mb-6">ARCHITECTURE POWERING THIS SITE</div>
            
            {/* Desktop Architecture Flow */}
            <div className="hidden lg:flex items-center justify-center gap-6 max-w-5xl mx-auto mb-8">
              {architectureFlow.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex items-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white border-2 border-black flex items-center justify-center mb-2 mx-auto hover-lift transition-all">
                        <Icon size={24} />
                      </div>
                      <div className="label-small mb-1">{step.label}</div>
                      <div className="text-xs opacity-60">{step.detail}</div>
                    </div>
                    {index < architectureFlow.length - 1 && (
                      <ArrowRight className="mx-4 text-gray-400" size={20} />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Architecture Flow */}
            <div className="lg:hidden grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
              {architectureFlow.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-white border border-gray-300 flex items-center justify-center mb-2 mx-auto">
                      <Icon size={18} />
                    </div>
                    <div className="label-small text-xs mb-1">{step.label}</div>
                    <div className="text-xs opacity-60">{step.detail}</div>
                  </div>
                );
              })}
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="text-center p-4 bg-white border border-gray-200 hover-lift">
                <div className="text-regular mb-1">&lt; 1.2s</div>
                <div className="label-small text-xs">LOAD TIME</div>
              </div>
              <div className="text-center p-4 bg-white border border-gray-200 hover-lift">
                <div className="text-regular mb-1">200+</div>
                <div className="label-small text-xs">CDN EDGES</div>
              </div>
              <div className="text-center p-4 bg-white border border-gray-200 hover-lift">
                <div className="text-regular mb-1">99.9%</div>
                <div className="label-small text-xs">UPTIME</div>
              </div>
              <div className="text-center p-4 bg-white border border-gray-200 hover-lift">
                <div className="text-regular mb-1">SSL/TLS</div>
                <div className="label-small text-xs">SECURE</div>
              </div>
            </div>
          </div>

          {/* Location and Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-body mb-8">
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
          <div className="text-body max-w-3xl mx-auto opacity-80 text-center mb-8">
            {about.description}
          </div>

          {/* Key Expertise Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8">
            <div className="text-center p-4 bg-white/50 border border-gray-200">
              <div className="label-small mb-2">MICROSERVICES</div>
              <div className="text-body text-sm">High-availability .NET Core & Spring Boot systems</div>
            </div>
            <div className="text-center p-4 bg-white/50 border border-gray-200">
              <div className="label-small mb-2">AWS CLOUD</div>
              <div className="text-body text-sm">EC2, Lambda, S3, CloudFront, Kubernetes</div>
            </div>
            <div className="text-center p-4 bg-white/50 border border-gray-200">
              <div className="label-small mb-2">PERFORMANCE</div>
              <div className="text-body text-sm">25% cost reduction, 95% efficiency improvement</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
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