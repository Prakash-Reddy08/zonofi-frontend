import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
interface TextPairProps {
  /**
   * Content for the first text
   */
  firstText: string;
  /**
   * Style for the first text
   */
  textStyle1?: React.CSSProperties;
  /**
   * Content for the second text
   */
  secondText?: string;
  /**
   * Style for the second text
   */
  textStyle2?: React.CSSProperties;
  /**
   * Style for the parent body
   */
  style?: React.CSSProperties;
}
export const TextPair = (props: TextPairProps) => {
  const { firstText, secondText, textStyle1, textStyle2, style } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div className="products-column-pair" style={style}>
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: 16,
          whiteSpace: 'nowrap',
          ...textStyle1,
        }}
      >
        {firstText}
      </span>
      {secondText && (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontStyle: 'italic',
            fontSize: 14,
            color: '#8590A2',
            whiteSpace: 'nowrap',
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
