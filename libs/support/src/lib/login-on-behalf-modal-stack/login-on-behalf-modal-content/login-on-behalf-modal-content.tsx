import {
  Avatar,
  Button,
  colors,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { WorkspaceRoleEntry } from '@zonofi/seller-rtk-store';

interface Props {
  onConfirm: () => void;
  selectedUserData: WorkspaceRoleEntry;
}

export const LoginOnBehalfContent: React.FC<Props> = ({
  onConfirm,
  selectedUserData,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 25,
        padding: 35,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <img
          src={SHARED_SVGS.ZotokCircle}
          style={{
            height: 'auto',
            width: 140,
          }}
          alt="logo"
        />
      </div>
      <span style={theme.fontConfig.regular}>
        Confirm before you are logging on behalf of different user
      </span>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          paddingBottom: 5,
          paddingTop: 5,
          marginLeft: '10px',
          justifyContent: 'center',
        }}
      >
        <span style={{ textDecoration: 'none', marginRight: 12 }}>
          <Avatar
            title={selectedUserData?.workspace?.spaceName}
            cfa={true}
            size={48}
          />
        </span>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 22,
              whiteSpace: 'nowrap',
              textDecoration: 'underline',
              color: theme.table.underline,
            }}
          >
            {selectedUserData?.workspace?.spaceName}
          </span>
        </div>
      </div>
      <Button
        variant={'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text={'Switch Account'}
        outerStyle={{
          padding: 10,
        }}
        textStyle={{
          color: colors.white.color,
          ...theme.fontConfig.semiBold,
        }}
        onPress={onConfirm}
      />
    </div>
  );
};
