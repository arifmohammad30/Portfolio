import { useActiveSection } from '../hooks/useActiveSection';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { INSTAGRAM_URL } from '../../features/art/data/artData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'art-gallery', label: 'Art' },
  { id: 'contact', label: 'Contact' }
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arifmohammad30/',
    Icon: LinkedinIcon
  },
  {
    name: 'GitHub',
    href: 'https://github.com/arifmohammad30',
    Icon: GithubIcon
  },
  {
    name: 'Instagram',
    href: INSTAGRAM_URL,
    Icon: InstagramIcon
  }
];

const Navbar = () => {
  const { isMenuOpen, setIsMenuOpen, activeSection, handleNavClick } = useActiveSection();

  return (
    <>
      <div
        className={`nav-backdrop ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
      <nav className="glass-nav" id="glass-nav" aria-label="Primary navigation">
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          Mohammad Arif
        </a>

        <div className="nav-actions-mobile">
          <button
            type="button"
            className={`burger-menu ${isMenuOpen ? 'active' : ''}`}
            id="burger-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="nav-pill-menu"
          >
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </button>
        </div>

        <div id="nav-pill-menu" className={`nav-pill ${isMenuOpen ? 'active' : ''}`}>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="nav-links">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => handleNavClick(e, id)}
                  className={activeSection === id ? 'active' : ''}
                  aria-current={activeSection === id ? 'page' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-mobile-socials">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-icon"
                title={name}
                aria-label={`${name} profile`}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="nav-socials">
          {SOCIAL_LINKS.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon"
              title={name}
              aria-label={`${name} profile`}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
