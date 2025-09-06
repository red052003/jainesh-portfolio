import React from 'react';
import './AnimatedArchitecture.css';

const AnimatedArchitecture = () => {
  return (
    <div className="animated-architecture">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 800"
        className="architecture-svg"
      >
        {/* Background Grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(35,35,35,0.05)" strokeWidth="1"/>
          </pattern>
          
          {/* Gradients for services */}
          <linearGradient id="route53Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF9900" />
            <stop offset="100%" stopColor="#FF6600" />
          </linearGradient>
          
          <linearGradient id="cloudfrontGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9D5AAE" />
            <stop offset="100%" stopColor="#7B47A3" />
          </linearGradient>
          
          <linearGradient id="s3Gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3F48CC" />
            <stop offset="100%" stopColor="#2E3B9B" />
          </linearGradient>
          
          <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF9900" />
            <stop offset="100%" stopColor="#CC7700" />
          </linearGradient>
          
          <linearGradient id="wafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF9900" />
            <stop offset="100%" stopColor="#E68500" />
          </linearGradient>
        </defs>

        {/* Background Grid */}
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Connection Lines */}
        <g stroke="rgba(35,35,35,0.1)" strokeWidth="2" fill="none">
          {/* User to Route 53 */}
          <path d="M 100 400 Q 180 350 260 320" className="connection-line" />
          
          {/* Route 53 to Shield */}
          <path d="M 300 300 Q 350 280 400 300" className="connection-line" />
          
          {/* Shield to WAF */}
          <path d="M 440 320 Q 480 340 520 320" className="connection-line" />
          
          {/* WAF to CloudFront */}
          <path d="M 560 300 Q 650 250 750 300" className="connection-line" />
          
          {/* CloudFront to Edge Servers */}
          <path d="M 790 320 Q 850 280 900 250" className="connection-line" />
          <path d="M 790 320 Q 850 320 900 320" className="connection-line" />
          <path d="M 790 320 Q 850 360 900 390" className="connection-line" />
          
          {/* CloudFront to S3 */}
          <path d="M 750 340 Q 800 450 900 500" className="connection-line" />
          
          {/* Back to Browser */}
          <path d="M 900 320 Q 1000 350 1100 400" className="connection-line" />
        </g>

        {/* User/Browser */}
        <g className="service-node">
          <circle cx="80" cy="400" r="30" fill="rgba(35,35,35,0.1)" stroke="#333" strokeWidth="2"/>
          <g transform="translate(65, 385)">
            {/* Monitor icon */}
            <rect x="0" y="10" width="30" height="20" rx="2" fill="none" stroke="#333" strokeWidth="2"/>
            <rect x="5" y="15" width="20" height="10" fill="#333"/>
            <rect x="12" y="32" width="6" height="3" fill="#333"/>
            <rect x="8" y="35" width="14" height="2" fill="#333"/>
          </g>
          <text x="80" y="450" textAnchor="middle" className="service-label">User</text>
        </g>

        {/* Route 53 */}
        <g className="service-node">
          <circle cx="280" cy="320" r="35" fill="url(#route53Gradient)" stroke="#FF6600" strokeWidth="2"/>
          <g transform="translate(265, 305)">
            {/* DNS/Globe icon */}
            <circle cx="15" cy="15" r="12" fill="none" stroke="white" strokeWidth="2"/>
            <path d="M 8 15 Q 15 8 22 15 Q 15 22 8 15" fill="none" stroke="white" strokeWidth="1.5"/>
            <path d="M 15 3 L 15 27 M 3 15 L 27 15" stroke="white" strokeWidth="1.5"/>
          </g>
          <text x="280" y="370" textAnchor="middle" className="service-label">Route 53</text>
        </g>

        {/* AWS Shield */}
        <g className="service-node">
          <circle cx="420" cy="320" r="30" fill="url(#shieldGradient)" stroke="#CC7700" strokeWidth="2"/>
          <g transform="translate(405, 305)">
            {/* Shield icon */}
            <path d="M 15 5 L 25 10 L 25 20 Q 25 25 15 28 Q 5 25 5 20 L 5 10 Z" fill="white" stroke="none"/>
            <path d="M 12 15 L 14 17 L 18 13" fill="none" stroke="#FF9900" strokeWidth="2"/>
          </g>
          <text x="420" y="365" textAnchor="middle" className="service-label">AWS Shield</text>
        </g>

        {/* AWS WAF */}
        <g className="service-node">
          <circle cx="540" cy="320" r="30" fill="url(#wafGradient)" stroke="#E68500" strokeWidth="2"/>
          <g transform="translate(525, 305)">
            {/* WAF/Firewall icon */}
            <rect x="5" y="8" width="20" height="14" rx="2" fill="none" stroke="white" strokeWidth="2"/>
            <path d="M 10 12 L 12 14 L 16 10 M 10 16 L 12 18 L 16 14" stroke="white" strokeWidth="1.5" fill="none"/>
          </g>
          <text x="540" y="365" textAnchor="middle" className="service-label">AWS WAF</text>
        </g>

        {/* CloudFront */}
        <g className="service-node">
          <circle cx="750" cy="320" r="40" fill="url(#cloudfrontGradient)" stroke="#7B47A3" strokeWidth="2"/>
          <g transform="translate(730, 300)">
            {/* CloudFront icon */}
            <circle cx="20" cy="20" r="15" fill="none" stroke="white" strokeWidth="2"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
            <circle cx="28" cy="12" r="3" fill="white"/>
            <circle cx="12" cy="28" r="3" fill="white"/>
            <circle cx="28" cy="28" r="3" fill="white"/>
            <circle cx="20" cy="20" r="4" fill="white"/>
          </g>
          <text x="750" y="375" textAnchor="middle" className="service-label">CloudFront</text>
        </g>

        {/* CloudFront Edge Servers */}
        <g className="service-node">
          <rect x="880" y="230" width="40" height="30" rx="5" fill="url(#cloudfrontGradient)" stroke="#7B47A3" strokeWidth="2"/>
          <g transform="translate(890, 235)">
            <rect x="5" y="5" width="20" height="3" fill="white"/>
            <rect x="5" y="10" width="20" height="3" fill="white"/>
            <rect x="5" y="15" width="20" height="3" fill="white"/>
          </g>
          <text x="900" y="275" textAnchor="middle" className="service-label-small">Edge 1</text>
        </g>

        <g className="service-node">
          <rect x="880" y="300" width="40" height="30" rx="5" fill="url(#cloudfrontGradient)" stroke="#7B47A3" strokeWidth="2"/>
          <g transform="translate(890, 305)">
            <rect x="5" y="5" width="20" height="3" fill="white"/>
            <rect x="5" y="10" width="20" height="3" fill="white"/>
            <rect x="5" y="15" width="20" height="3" fill="white"/>
          </g>
          <text x="900" y="345" textAnchor="middle" className="service-label-small">Edge 2</text>
        </g>

        <g className="service-node">
          <rect x="880" y="370" width="40" height="30" rx="5" fill="url(#cloudfrontGradient)" stroke="#7B47A3" strokeWidth="2"/>
          <g transform="translate(890, 375)">
            <rect x="5" y="5" width="20" height="3" fill="white"/>
            <rect x="5" y="10" width="20" height="3" fill="white"/>
            <rect x="5" y="15" width="20" height="3" fill="white"/>
          </g>
          <text x="900" y="415" textAnchor="middle" className="service-label-small">Edge 3</text>
        </g>

        {/* S3 Bucket */}
        <g className="service-node">
          <ellipse cx="920" cy="500" rx="35" ry="25" fill="url(#s3Gradient)" stroke="#2E3B9B" strokeWidth="2"/>
          <g transform="translate(905, 485)">
            {/* S3 Bucket icon */}
            <ellipse cx="15" cy="10" rx="12" ry="8" fill="none" stroke="white" strokeWidth="2"/>
            <ellipse cx="15" cy="20" rx="12" ry="8" fill="none" stroke="white" strokeWidth="2"/>
            <path d="M 3 10 L 3 20 M 27 10 L 27 20" stroke="white" strokeWidth="2"/>
          </g>
          <text x="920" y="540" textAnchor="middle" className="service-label">S3 Bucket</text>
        </g>

        {/* Browser Result */}
        <g className="service-node">
          <circle cx="1120" cy="400" r="30" fill="rgba(35,35,35,0.1)" stroke="#38FF62" strokeWidth="3"/>
          <g transform="translate(1105, 385)">
            {/* Monitor with checkmark */}
            <rect x="0" y="10" width="30" height="20" rx="2" fill="none" stroke="#38FF62" strokeWidth="2"/>
            <rect x="5" y="15" width="20" height="10" fill="#38FF62" opacity="0.3"/>
            <path d="M 10 20 L 13 23 L 20 16" stroke="#38FF62" strokeWidth="2" fill="none"/>
          </g>
          <text x="1120" y="450" textAnchor="middle" className="service-label">Loaded!</text>
        </g>

        {/* Animated Data Packets */}
        <g className="data-packets">
          {/* Packet 1: User to Route 53 */}
          <circle r="3" fill="#38FF62" className="packet packet-1">
            <animateMotion dur="8s" repeatCount="indefinite">
              <path d="M 100 400 Q 180 350 260 320"/>
            </animateMotion>
          </circle>

          {/* Packet 2: Route 53 to Shield */}
          <circle r="3" fill="#38FF62" className="packet packet-2">
            <animateMotion dur="8s" repeatCount="indefinite" begin="1s">
              <path d="M 300 300 Q 350 280 400 300"/>
            </animateMotion>
          </circle>

          {/* Packet 3: Shield to WAF */}
          <circle r="3" fill="#38FF62" className="packet packet-3">
            <animateMotion dur="8s" repeatCount="indefinite" begin="2s">
              <path d="M 440 320 Q 480 340 520 320"/>
            </animateMotion>
          </circle>

          {/* Packet 4: WAF to CloudFront */}
          <circle r="3" fill="#38FF62" className="packet packet-4">
            <animateMotion dur="8s" repeatCount="indefinite" begin="3s">
              <path d="M 560 300 Q 650 250 750 300"/>
            </animateMotion>
          </circle>

          {/* Packet 5: CloudFront to Edge */}
          <circle r="3" fill="#FF9900" className="packet packet-5">
            <animateMotion dur="8s" repeatCount="indefinite" begin="4s">
              <path d="M 790 320 Q 850 280 900 250"/>
            </animateMotion>
          </circle>

          {/* Packet 6: CloudFront to S3 */}
          <circle r="3" fill="#3F48CC" className="packet packet-6">
            <animateMotion dur="8s" repeatCount="indefinite" begin="4.5s">
              <path d="M 750 340 Q 800 450 900 500"/>
            </animateMotion>
          </circle>

          {/* Return Packet: Edge to Browser */}
          <circle r="3" fill="#9D5AAE" className="packet packet-7">
            <animateMotion dur="8s" repeatCount="indefinite" begin="6s">
              <path d="M 900 320 Q 1000 350 1100 400"/>
            </animateMotion>
          </circle>
        </g>

        {/* Performance Stats Overlay */}
        <g className="stats-overlay" opacity="0.8">
          <rect x="50" y="50" width="200" height="80" rx="5" fill="rgba(255,255,255,0.9)" stroke="rgba(35,35,35,0.1)"/>
          <text x="60" y="75" className="stats-title">PERFORMANCE</text>
          <text x="60" y="95" className="stats-text">Load Time: &lt; 1.2s</text>
          <text x="60" y="110" className="stats-text">Uptime: 99.9%</text>
          <text x="60" y="125" className="stats-text">Global CDN: 200+ edges</text>
        </g>

        {/* Security Badge */}
        <g className="security-badge" opacity="0.8">
          <rect x="950" y="50" width="200" height="60" rx="5" fill="rgba(56,255,98,0.1)" stroke="#38FF62"/>
          <text x="960" y="75" className="security-title">SECURED BY AWS</text>
          <text x="960" y="95" className="security-text">Shield + WAF + SSL/TLS</text>
        </g>
      </svg>
    </div>
  );
};

export default AnimatedArchitecture;