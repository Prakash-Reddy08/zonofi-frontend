import { TextField } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomPopUp, CustomSvg, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useMemo, useState } from 'react';

interface CONumberPopUpProps {}

export const CONumberPopUp: React.FC<CONumberPopUpProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [coNumber, setCODetails] = useState('');

  const marginTopBottom = {
    marginTop: 5,
    marginBottom: 5,
  };
  const fontRegular = {
    ...theme.fontConfig.regular,
    color: '#414854',
  };

  const fontSemiBold = {
    fontSize: 14,
    ...theme.fontConfig.medium,
    color: '#414854',
  };

  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    setCODetails(e.target.value);
  };

  const disableBtn = useMemo(() => coNumber?.length === 0, [coNumber]);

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
        <span
          style={{
            ...fontSemiBold,
            ...marginTopBottom,
          }}
        >
          Set or add CO number to the order
        </span>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            ...marginTopBottom,
          }}
        >
          <span
            style={{
              ...marginTopBottom,
              ...fontRegular,
              fontSize: 12,
            }}
          >
            CO No.
          </span>
          <TextField
            placeholder="Ex: 3848236833"
            onChange={(e) => onChange(e, 'coNumber')}
            value={coNumber}
            inputProps={{
              style: {
                fontSize: 14,
                paddingLeft: 10,
                paddingRight: 10,
                paddingTop: 8,
                paddingBottom: 8,
              },
            }}
          />
        </div>
        <button
          style={{
            ...marginTopBottom,
            ...fontRegular,
            fontSize: 14,
            border: 0,
            borderRadius: 6,
            padding: 10,
            color: '#414854',
          }}
          disabled={disableBtn}
        >
          Add
        </button>
        {/* <button
          style={{
            ...marginTopBottom,
            ...fontRegular,
            border: 0,
            padding: 10,
          }}
        >
          Set Prefix as Default & Add
        </button> */}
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
      shadowColor={colors.black.color}
      shadowOffset={{ height: 0, width: 0 }}
      shadowOpacity={0.1}
      shadowRadius={20}
      borderRadius={8}
    />
  );
};
