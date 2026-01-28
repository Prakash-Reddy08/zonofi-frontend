import React, { useContext } from 'react';
import { Avatar, TexWithTruncate } from '@zonofi/shared';
import Popup from 'reactjs-popup';
import { titleTruncate } from '@zonofi/common';
interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular' | 'bold';
  fontColor?: string;
  style?: React.CSSProperties;
  showAvatar?: boolean;
  showTextUnderLine?: boolean;
  onClick?: () => void;
  className?: string;
  Icon?:
    | React.FunctionComponent<
        React.SVGProps<SVGSVGElement> & {
          title?: string;
        }
      >
    | string;
  isTextCentered?: boolean;
  size?: number;
  nativeID?: string;
  truncateValue?: number;
}
export const GetString: React.FC<getStringProps> = ({
  text,
  fontSize,
  fontStyle,
  fontColor,
  onClick,
  style,
  size,
  nativeID,
  isTextCentered,
  showAvatar = false,
  showTextUnderLine = false,
  className,
  Icon = null,
  truncateValue,
}) => {
  const fontConfig =
    fontStyle === 'bold'
      ? 'primary-font-bold'
      : fontStyle === 'semibold'
        ? 'primary-font-semibold'
        : 'primary-font-regular';
  return (
    <div
      className={className && className}
      style={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
        ...(isTextCentered ? { alignSelf: 'center' } : {}),
      }}
      onClick={() => onClick && onClick()}
    >
      {showAvatar && <Avatar size={24} cfa={true} title={text} />}
      {Icon ? (
        typeof Icon === 'string' ? (
          Icon.startsWith('<svg') || Icon.startsWith('data:image/svg') ? (
            <span
              style={{ width: size, height: size }}
              dangerouslySetInnerHTML={{ __html: Icon }}
            />
          ) : /\.(svg|png|jpg|jpeg|gif|webp)$/i.test(Icon) ||
            Icon.startsWith('http') ? (
            <img alt="icon" src={Icon} width={size} height={size} />
          ) : (
            <span
              style={{
                fontSize: size || 10,
                lineHeight: 1,
                color: fontColor || '#555',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Segoe-UI-VF',
              }}
            >
              {Icon}
            </span>
          )
        ) : (
          <Icon width={size} height={size} color={fontColor} />
        )
      ) : null}

      {truncateValue && text?.length > truncateValue ? (
        <Popup
          on={['hover']}
          trigger={
            <span
              style={{
                fontSize: fontSize || '14px',
                color: fontColor || '#000',
                overflowWrap: 'anywhere',
                // textTransform: 'capitalize',
                textDecoration: showTextUnderLine ? 'underline' : '',
                ...style,
              }}
              className={fontConfig}
            >
              {titleTruncate(text ?? '-', truncateValue ?? 17)}
            </span>
          }
        >
          <div
            style={{
              width: 300,
              maxWidth: 300,
              backgroundColor: '#fff',
              borderRadius: 4,
              padding: 6,
              boxShadow: '0 0 10px 0 rgba(0, 0, 0, 0.1)',
              zIndex: 99999,
            }}
          >
            <span
              style={{
                fontSize: fontSize || '14px',
                color: fontColor || '#000',
                // overflowWrap: 'anywhere',
                // textTransform: 'capitalize',
                textDecoration: showTextUnderLine ? 'underline' : '',
                ...style,
              }}
              className={'primary-font-regular'}
            >
              {text}
            </span>
          </div>
        </Popup>
      ) : (
        <span
          // id={nativeID}
          style={{
            fontSize: fontSize || '14px',
            color: fontColor || '#000',
            overflowWrap: 'anywhere',
            // textTransform: 'capitalize',
            textDecoration: showTextUnderLine ? 'underline' : '',
            ...style,
          }}
          className={fontConfig}
        >
          {text}
        </span>
      )}
    </div>
  );
};
