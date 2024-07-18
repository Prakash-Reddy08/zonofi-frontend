import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
interface TextPairProps {
  firstText: string;
  secondText?: string;
}
export const TextPair = (props: TextPairProps) => {
  const { firstText, secondText } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div className="products-column-pair">
      <span style={{ ...theme.fontConfig.regular, fontSize: '14px' }}>
        {firstText}
      </span>
      {secondText && (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontStyle: 'italic',
            fontSize: '14px',
            color: '#8590A2',
          }}
        >
          {secondText}
        </span>
      )}
    </div>
  );
};

export default TextPair;
