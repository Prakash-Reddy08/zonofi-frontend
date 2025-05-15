import React from 'react';
import './embedded-signup-link.scss';
import { FaExternalLinkAlt } from 'react-icons/fa';

const EmbeddedLinkCard: React.FC<{ link: string, onClick: () => void }> = ({ link, onClick }) => {
  return (
    <div className="embedded-signup-card">
      <div className="embedded-signup-header">Embedded Sign-Up link</div>
      <div className="embedded-signup-description">
        Click on the WABA Embedded Sign-Up link to start the setup process and follow the on-screen instructions to complete the registration.
      </div>
      <div className="embedded-signup-link-container" onClick={onClick}>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="embedded-signup-link"
          style={{ textDecoration: 'underline'}}
        >
          {link}
          <FaExternalLinkAlt className="embedded-signup-icon" />
        </a>
      </div>
    </div>
  );
};

export default EmbeddedLinkCard;
