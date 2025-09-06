import React from 'react';
import { ArrowDown, Mail, MapPin, Globe, Zap, Database, Monitor, ArrowRight } from 'lucide-react';
import { mockData } from '../mock';
import AnimatedArchitecture from './AnimatedArchitecture';

const Hero = () => {
  const { personal, about } = mockData;

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Animated Architecture Background */}
      <AnimatedArchitecture />
      
      <div className="container relative z-10">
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

          {/* Quick Architecture Summary */}
          <div className="mb-12">
            <div className="label-small text-center mb-6">ARCHITECTURE POWERING THIS SITE</div>
            
            {/* Simplified Architecture Flow for Overlay */}
            <div className="flex items-center justify-center gap-4 max-w-4xl mx-auto mb-8 bg-white/80 backdrop-blur-sm rounded-none border border-gray-200 p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 border border-orange-300 flex items-center justify-center mb-2 mx-auto">
                  <Globe size={20} className="text-orange-600" />
                </div>
                <div className="label-small text-xs">Route 53</div>
              </div>
              
              <ArrowRight className="text-gray-400" size={16} />
              
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 border border-purple-300 flex items-center justify-center mb-2 mx-auto">
                  <Zap size={20} className="text-purple-600" />
                </div>
                <div className="label-small text-xs">CloudFront</div>
              </div>
              
              <ArrowRight className="text-gray-400" size={16} />
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 border border-blue-300 flex items-center justify-center mb-2 mx-auto">
                  <Database size={20} className="text-blue-600" />
                </div>
                <div className="label-small text-xs">S3 Bucket</div>
              </div>
              
              <ArrowRight className="text-gray-400" size={16} />
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 border border-green-300 flex items-center justify-center mb-2 mx-auto">
                  <Monitor size={20} className="text-green-600" />
                </div>
                <div className="label-small text-xs">Your Browser</div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200 hover-lift">
                <div className="text-regular mb-1">&lt; 1.2s</div>
                <div className="label-small text-xs">LOAD TIME</div>
              </div>
              <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200 hover-lift">
                <div className="text-regular mb-1">200+</div>
                <div className="label-small text-xs">CDN EDGES</div>
              </div>
              <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200 hover-lift">
                <div className="text-regular mb-1">99.9%</div>
                <div className="label-small text-xs">UPTIME</div>
              </div>
              <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200 hover-lift">
                <div className="text-regular mb-1">SSL/TLS</div>
                <div className="label-small text-xs">SECURE</div>
              </div>
            </div>
          </div>

          {/* Location and Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-body mb-8">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 border border-gray-200">
              <MapPin size={16} />
              <span>{personal.location}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 border border-gray-200">
              <Mail size={16} />
              <a href={`mailto:${personal.email}`} className="hover-opacity">
                {personal.email}
              </a>
            </div>
          </div>

          {/* Description */}
          <div className="text-body max-w-3xl mx-auto opacity-90 text-center mb-8 bg-white/80 backdrop-blur-sm p-6 border border-gray-200">
            {about.description}
          </div>

          {/* Key Expertise Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-8">
            <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200">
              <div className="label-small mb-2">MICROSERVICES</div>
              <div className="text-body text-sm">High-availability .NET Core & Spring Boot systems</div>
            </div>
            <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200">
              <div className="label-small mb-2">AWS CLOUD</div>
              <div className="text-body text-sm">EC2, Lambda, S3, CloudFront, Kubernetes</div>
            </div>
            <div className="text-center p-4 bg-white/90 backdrop-blur-sm border border-gray-200">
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