import {
  CustomPopUp,
  CustomSvg,
  ThemeContext,
  colors,
  Environment,
} from '@zonofi/shared';
import React, { useState, useContext } from 'react';
import { Pressable, Text, View, TouchableOpacity } from 'react-native';
interface CreateCampaignDropdownProps {
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  selectAndSearchClick: React.Dispatch<React.SetStateAction<boolean>>;
  buttonText?: string;
}
export const CreateCampaignDropdown: React.FC<CreateCampaignDropdownProps> = ({
  setOpenCustomerUploadDrawer,
  selectAndSearchClick,
  buttonText,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <TouchableOpacity>
      <CustomPopUp
        icon={
          <View
            style={{
              maxWidth: 90,
              maxHeight: 32,
              borderWidth: 1,
              paddingVertical: 6,
              paddingHorizontal: 12,
              borderRadius: 4,
              borderColor: '#32A7E8',
              display: 'flex',
              flexDirection: 'row',
              marginLeft: 10,
              marginRight: 10,
            }}
          >
            <Text
              style={{
                color: '#32A7E8',
                fontSize: 14,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontWeight: theme.fontConfig.semiBold.fontWeight,
              }}
            >
              Menu&nbsp;&nbsp;
            </Text>
            {isOpen ? (
              <img src={SVGS.DropdownUpArrow} />
            ) : (
              <img src={SVGS.DropdownDownArrow} />
            )}
          </View>
        }
        open={isOpen}
        event="click"
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        position={['bottom left', 'bottom right']}
        arrow={false}
        content={
          <View
            style={{
              backgroundColor: theme.dropDown.background,
              borderWidth: 1,
              borderColor: colors.chineseWhite.primary,
              borderRadius: 6,
              borderStyle: 'solid',
              height: 88,
            }}
          >
            <Pressable
              onPress={() => {
                selectAndSearchClick(true);
                setIsOpen(false);
              }}
              style={[]}
            >
              <div className="select-customers-container">
                <CustomSvg
                  svg={SVGS.SearchLarge}
                  height={16}
                  width={16}
                  colors={{ fill: theme.text.primary }}
                />
                <Text
                  style={[
                    styles.listText,
                    {
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  {buttonText ? buttonText : 'Search and Add Customers'}
                </Text>
              </div>
            </Pressable>

            <Pressable
              onPress={() => {
                setOpenCustomerUploadDrawer(true);
                setIsOpen(false);
              }}
              style={[]}
            >
              <div className="select-customers-container">
                <CustomSvg
                  svg={SVGS.UploadIcon}
                  height={16}
                  width={16}
                  colors={{ fill: theme.text.primary }}
                />
                <Text
                  style={[
                    styles.listText,
                    {
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  Upload File
                </Text>
              </div>
            </Pressable>
          </View>
        }
      />
    </TouchableOpacity>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';
import { SVGS } from '@zonofi/commerce-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

const styles = EStyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
});
