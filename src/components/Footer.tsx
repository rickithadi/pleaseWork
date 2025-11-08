import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface FooterProps {
  siteName: string;
  text: string;
  links: Array<{ text: string; href: string; isExternal: boolean }>;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  socialLinks: Array<{ icon: string; href: string }>;
  html: string;
}

const Footer: React.FC<FooterProps> = ({
  siteName,
  text,
  links,
  contactInfo,
  socialLinks,
  html,
}) => {
  return (
    <footer className="bg-brand-1 text-white py-12 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">{siteName}</h3>
          <p>{text}</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Quick Links</h3>
          <ul className="space-y-2">
            {links.map((link, index) => (
              <li key={index}>
                {link.isExternal ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand-2"
                  >
                    {link.text}
                  </a>
                ) : (
                  <Link to={link.href} className="hover:text-brand-2">
                    {link.text}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Contact</h3>
          <ul className="space-y-2">
            <li>
              <a href={`tel:${contactInfo.phone}`} className="hover:text-brand-2">
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contactInfo.email}`} className="hover:text-brand-2">
                {contactInfo.email}
              </a>
            </li>
            <li>{contactInfo.address}</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Follow Us</h3>
          <ul className="flex space-x-4">
            {socialLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <i className={`fab fa-${link.icon} text-2xl hover:text-brand-2`}></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-brand-2 pt-4 text-center text-sm">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </footer>
  );
}

export default Footer;