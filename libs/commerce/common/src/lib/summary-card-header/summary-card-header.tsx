import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import SummaryCard from '../summary-card/summary-card';
import './summary-card-header.scss';

export interface Cards {
  heading: string;
  value: string | number;
  color: string;
  isButton?: boolean;
  buttonAction?: () => void;
}

export interface SummaryCardHeaderProps {
  heading: string;
  description?: string;
  cards: Cards[];
  extraCard?: React.ReactNode;
  setSelected?: React.Dispatch<React.SetStateAction<string>>;
  selected?: string;
  onClose?: () => void;
}

export const SummaryCardHeader: React.FC<SummaryCardHeaderProps> = ({
  heading,
  description,
  cards,
  extraCard,
  setSelected,
  selected,
  onClose,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <div className="summary-header-container">
      <div className="summary-header-left">
        {onClose && (
          <img
            src={SHARED_SVGS.BackArrowLT}
            onClick={onClose}
            style={{ cursor: 'pointer', height: 16, width: 16, marginTop: 2 }}
          />
        )}

        <h2
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {heading}
          {description && ` - ${description}`}
        </h2>
      </div>

      <div className="summary-header-cards">
        {extraCard}

        {cards.map((x, index) =>
          x?.isButton ? (
            <div
              key={index}
              className={`card-button ${selected === x.heading ? 'selected' : ''}`}
              onClick={() => {
                setSelected && setSelected(x.heading);
                x?.buttonAction && x.buttonAction();
              }}
            >
              <SummaryCard
                heading={x.heading}
                value={x.value?.toString()}
                color={x.color ?? theme.text.primary}
                module={heading}
              />
            </div>
          ) : (
            <div key={index} className="card-item">
              <SummaryCard
                heading={x.heading}
                value={x.value?.toString()}
                color={x.color ?? theme.text.primary}
                module={heading}
              />
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SummaryCardHeader;
