import { useState } from 'react';
import { BrandLogoIcon, MenuIcon, SearchIcon } from './WeatherIcons';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'forecast', label: 'Forecast' },
  { id: 'about', label: 'About' },
];

export default function Header({
  cityList,
  selectedCity,
  onSelectCity,
  activeNav,
  onNavClick,
  isLoading,
}) {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const trimmedQuery = query.trim();
  const filteredCities = cityList.filter((city) =>
    city.toLowerCase().includes(trimmedQuery.toLowerCase())
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!trimmedQuery) return;
    onSelectCity(trimmedQuery);
    setQuery('');
    setShowDropdown(false);
    setMenuOpen(false);
  };

  const handlePickCity = (city) => {
    onSelectCity(city);
    setQuery('');
    setShowDropdown(false);
    setMenuOpen(false);
  };

  const handleNav = (id) => {
    onNavClick(id);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Logo and Brand Name */}
        <a
          href="#home"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
        >
          <BrandLogoIcon size={36} />
          <span className="brand-text">
            Weather<span className="brand-accent">Now</span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeNav === link.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="header-actions">
          <div className="search-wrapper">
            <form className="search-form" onSubmit={handleSubmit} role="search">
              <button
                type="submit"
                className="search-submit-btn"
                aria-label="Search weather"
                disabled={isLoading}
              >
                <SearchIcon size={17} />
              </button>
              <input
                type="text"
                className="search-input"
                placeholder="Search any city..."
                aria-label="Search city"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 160)}
              />
            </form>

            {showDropdown && (
              <div className="search-dropdown">
                {trimmedQuery && (
                  <button
                    type="button"
                    className="dropdown-item live-search-item"
                    onMouseDown={() => handlePickCity(trimmedQuery)}
                  >
                    <span>Search &ldquo;{trimmedQuery}&rdquo;</span>
                    <span className="current-pill">Live</span>
                  </button>
                )}

                {filteredCities.map((city) => {
                  const isActive = city.toLowerCase() === selectedCity.toLowerCase();
                  return (
                    <button
                      key={city}
                      type="button"
                      className={`dropdown-item ${isActive ? 'selected' : ''}`}
                      onMouseDown={() => handlePickCity(city)}
                    >
                      <span>{city}, India</span>
                      {isActive && <span className="current-pill">Active</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
    </header>
  );
}
