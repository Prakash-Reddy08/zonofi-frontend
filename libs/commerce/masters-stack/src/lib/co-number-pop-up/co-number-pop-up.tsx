import { TextField } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomPopUp, CustomSvg, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';

interface CONumberPopUpProps {}

export const CONumberPopUp: React.FC<CONumberPopUpProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const marginTopBottom = {
    marginTop: 5,
    marginBottom: 5,
  };
  const font = {
    fontSize: 14,
    ...theme.fontConfig.regular,
  };
  const fontSemiBold = {
    fontSize: 14,
    ...theme.fontConfig.medium,
  };

  const editButton = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          cursor: 'pointer',
        }}
      >
        <CustomSvg
          svg={SVGS.CreateIcon}
          colors={{
            fill: colors.steelBlue.color,
          }}
        />
        <span
          style={{
            color: colors.steelBlue.color,
            marginLeft: 5,
          }}
        >
          Add CO No.
        </span>
      </div>
    );
  };

  const contentBox = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
        }}
      >
        <span style={{ ...font, ...marginTopBottom }}>
          Set or add CO number to the order
        </span>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...marginTopBottom,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '30%',
            }}
          >
            <span style={{ ...marginTopBottom, ...font, color: '#414854' }}>
              Prefix
            </span>
            <TextField placeholder="Ex: SUN" />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '65%',
            }}
          >
            <span style={{ ...marginTopBottom, ...font, color: '#414854' }}>
              CO No.
            </span>
            <TextField placeholder="Ex: 3848236833" />
          </div>
        </div>
        <button
          style={{
            ...marginTopBottom,
            ...font,
          }}
        >
          Add
        </button>
        <button
          style={{
            ...marginTopBottom,
            ...font,
          }}
        >
          Set Prefix as Default & Add
        </button>
      </div>
    );
  };

  return (
    <CustomPopUp
      icon={editButton()}
      event={'click'}
      content={contentBox()}
      padding={15}
      color={colors.white.color}
      width={450}
    />
  );
};
