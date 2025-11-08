import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeroProps {
  heading: string;
  subheading: string;
  cta: Array<{
    html: string;
    links: Array<{ text: string; href: string }>;
  }>;
  backgroundImage: string;
}

const Hero: React.FC<HeroProps> = ({
  heading,
  subheading,
  cta,
  backgroundImage,
}) => {
  return (
    <section className="hero min-h-screen bg-[url('/api/placeholder/1200/600')] bg-cover bg-center">
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-4xl font-bold lg:text-6xl">{heading}</h1>
          <p className="mb-5 text-xl text-gray-600 lg:text-2xl">
            {subheading}
          </p>
          <div className="btn-group">
            {cta[0].links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                className={`btn ${
                  index === 0 ? 'btn-primary' : 'btn-outline'
                }`}
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;