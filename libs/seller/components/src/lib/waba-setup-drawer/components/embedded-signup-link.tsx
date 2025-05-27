import React from 'react';
import './embedded-signup-link.scss';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { SHARED_SVGS } from '@zonofi/shared';
const EmbeddedLinkCard: React.FC<{
  link: string;
  onClick: () => void;
  onRegenerateLinkClick: () => void;
  isLoading: boolean;
}> = ({ link, onClick, onRegenerateLinkClick, isLoading }) => {
  return (
    <div className="embedded-signup-card tour-waba-embedded-signup-card">
      <div className="embedded-signup-header">Embedded Sign-Up link</div>
      <div className="embedded-signup-description">
        Click on the WABA Embedded Sign-Up link to start the setup process and
        follow the on-screen instructions to complete the registration.
      </div>
      <div className="embedded-signup-link-container" onClick={onClick}>
        <a
          href={isLoading ? '#' : link}
          target="_blank"
          rel="noopener noreferrer"
          className="embedded-signup-link"
          style={{ textDecoration: 'underline' }}
          onClick={onClick}
        >
          {isLoading ? (
            <span className="regenerating-text">
              Regenerating link<span className="dot-animation">...</span>
            </span>
          ) : (
            <>
              {link}
              <img
                src={SHARED_SVGS.ExternalLinkWhite}
                alt="external-link"
                width={16}
                height={16}
                className="embedded-signup-icon"
              />
              {/* <FaExternalLinkAlt className="embedded-signup-icon" /> */}
            </>
          )}
        </a>
      </div>
      <div className="embedded-signup-description-2">
        If the link is not working,{' '}
        <span
          className="regenerate-link"
          onClick={onRegenerateLinkClick}
          style={{
            color: '#32A7E8',
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          click here
        </span>{' '}
        to regenerate the link.
      </div>
    </div>
  );
};

export default EmbeddedLinkCard;
