import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
interface TextPairProps {
  firstText: string;
  textStyle1?: React.CSSProperties;
  secondText?: string;
  textStyle2?: React.CSSProperties;
}
export const TextPair = (props: TextPairProps) => {
  const { firstText, secondText, textStyle1, textStyle2 } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div className="products-column-pair">
      <span
        style={{ ...theme.fontConfig.regular, fontSize: '14px', ...textStyle1 }}
      >
        {firstText}
      </span>
      {secondText && (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontStyle: 'italic',
            fontSize: '14px',
            color: '#8590A2',
            ...textStyle2,
          }}
        >
          {secondText}
        </span>
      )}
    </div>
  );
};

export default TextPair;
