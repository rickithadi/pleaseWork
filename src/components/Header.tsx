import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: string[];
  navigation: Array<{
    html: string;
    links: Array<{
      text: string;
      href: string;
    }>;
  }>;
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-1 shadow-lg">
      <div className="navbar container mx-auto py-4 px-6">
        <div className="navbar-start">
          <Link to="/" className="text-2xl font-bold text-brand-2">
            {siteName}
          </Link>
        </div>
        <div className="navbar-center hidden md:block">
          <ul className="menu menu-horizontal p-0 space-x-4">
            {navigation[0].links.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `font-medium ${
                      isActive
                        ? 'text-brand-2'
                        : 'hover:text-brand-2 transition-colors'
                    }`
                  }
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end space-x-4">
          <a
            href={`tel:${contactInfo.phone}`}
            className="font-medium hover:text-brand-2 transition-colors"
          >
            {contactInfo.phone}
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="btn btn-brand-1 text-brand-2 hover:bg-brand-2 hover:text-brand-1 transition-colors"
          >
            Free Consultation
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;