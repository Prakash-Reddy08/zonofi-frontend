import React, { useContext } from 'react';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  getUserData,
  useAppSelector,
  DocumentSubType,
  Workspace,
} from '@zonofi/seller-rtk-store';
import FloatingTextInput from '../FloatingTextInput';
import { useTheme } from 'react-native-paper';
import { View, Text } from 'react-native';
import { fontConfig, ThemeContext } from '@zonofi/shared';
import { FirmDetailsConstants, allowedDocumentTypes } from './constants';
import EStyleSheet from 'react-native-extended-stylesheet';
import { UploadOption } from '@zonofi/seller-design-system';

interface FirmLicenseProps {
  workspaceData: Workspace;
  screenWidth: number;
}

export const FirmLicense: React.FC<FirmLicenseProps> = ({
  workspaceData,
  screenWidth,
}) => {
  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useAppSelector(getUserData);
  const userType = useGetLoggedInUserType();

  return (
    userType === 'distributor' &&
    user.workspaceRoles?.includes('adm') && (
      <View>
        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? theme.input.label : '#808285',
            marginVertical: 20,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {FirmDetailsConstants.FIRM_LICENSE_DETAILS}
        </Text>
        <View style={styles.container2}>
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border, maxWidth: 192.5 },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: '#BFC0C2' },
            ]}
            overflow
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: '#BFC0C2' },
            ]}
            editable={false}
            disabled={true}
            title="DL Number"
            value={
              workspaceData?.principal?.length > 0
                ? workspaceData?.principal[0]?.dlNumber
                : ''
            }
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border, maxWidth: 192.5 },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: '#BFC0C2' },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: '#BFC0C2' },
            ]}
            overflow
            editable={false}
            disabled={true}
            title="Expiry Date"
            value={
              workspaceData?.principal?.length > 0
                ? workspaceData?.principal[0]?.dlExpiry
                : ''
            }
          />
          <UploadOption
            docSubType={DocumentSubType.DRUG_LICENSE}
            label={'DL Document'}
            containerStyles={{
              marginTop: screenWidth <= 1010 ? 0 : undefined,
            }}
            fileSizeLimit={2}
            customDownload
            documentMimeTypes={allowedDocumentTypes}
            edit={user.workspaceRoles?.includes('adm') ? true : false}
          />
        </View>
      </View>
    )
  );
};

const styles = EStyleSheet.create({
  container2: {
    flexDirection: 'row',
    width: '100%',
    flexWrap: 'wrap',
  },
  dropDownContainerStyles: {
    width: '400rem',
    borderColor: '#29346280',
    marginRight: 15,
  },
  selectContainerStyle: {
    height: 50,
    width: '400rem',
    marginRight: 15,
  },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: '6rem',
    marginBottom: '25rem',
    marginTop: '-10rem',
    width: '400rem',
    marginRight: 15,
    zIndex: 0,
  },
  textInputStyle: {
    fontSize: '16rem',
  },
  sectionTitle: {
    fontSize: '16rem',
    marginBottom: '10rem',
    color: '#ffffff',
  },
  placeholderTextstyle: {},
});
