import { IconType } from '@rneui/base';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import React, {
  FunctionComponent,
  SVGProps,
  useContext,
  useEffect,
  useRef,
} from 'react';
import Icon from 'react-native-easy-icon';
import './drop-down-item.scss';

export interface DropDownProps {
  name: string;
  icon?: { iconType: IconType; iconName: string; size?: number };
  onClick: () => void;
  svgIcon?: {
    svg: FunctionComponent<SVGProps<SVGSVGElement>>;
    color?: string;
    size?: string | number;
  };
}

export const DropDownItem = (props: DropDownProps) => {
  const { name, icon, onClick, svgIcon } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div className="drop-down-item-main-con" onClick={() => onClick()}>
      {icon && (
        <Icon
          //@ts-ignore
          type={icon.iconType}
          name={icon.iconName}
          size={icon.size || 18}
          color={theme.text.primary} //#33A7E8
          style={{
            marginTop: 2,
            fontWeight: 'bold',
          }}
        />
      )}
      {svgIcon && (
        <CustomSvg
          svg={svgIcon.svg}
          colors={{
            fill: theme.text.primary, //#33A7E8
          }}
          width={svgIcon.size || '18px'}
          height={svgIcon.size || '18px'}
        />
      )}
      <span
        style={{
          fontSize: 16,
          marginLeft: 5,
          color: theme.text.primary, //#33A7E8
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {name}
      </span>
    </div>
  );
};

export default DropDownItem;
