import { CustomPopUp, CustomSvg, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Pressable, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Hoverable } from 'react-native-web-hover';
import { SVGS } from '@zonofi/commerce-design-system';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { isOpenDrawerProps } from '@zonofi/seller-rtk-store';

interface CreateProductDropdownProps {
  popup: boolean;
  setPopup: (val: boolean) => any;
  isOpenDrawer: isOpenDrawerProps;
  setIsOpenDrawer: (val: isOpenDrawerProps) => any;
  goToUploadProduct: () => void;
  setCategoryEdit: (val: boolean) => any;
  setCategoryActionType: (val: string) => void;
  downloadProductList: () => void;
  setEnableProducts: (val: boolean) => void;
  setDisableProducts: (val: boolean) => void;
}

export const CreateProductDropdown: React.FC<CreateProductDropdownProps> = ({
  popup,
  setPopup,
  isOpenDrawer,
  setIsOpenDrawer,
  goToUploadProduct,
  setCategoryEdit,
  setCategoryActionType,
  downloadProductList,
  setEnableProducts,
  setDisableProducts,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Hoverable>
      {({ hovered }) => (
        <CustomPopUp
          open={popup}
          onOpen={() => setPopup(true)}
          onClose={() => setPopup(false)}
          icon={
            <View
              style={[
                styles.buttonStyle,
                {
                  width: 140,
                  backgroundColor: hovered || popup ? '#e8f4fb' : 'transparent',
                  borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                },
              ]}
            >
              <View
                style={{
                  backgroundColor: '#33A7E8',
                  borderRadius: 15,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  marginRight: 4,
                  paddingBottom: 0.3,
                  height: 18,
                  width: 18,
                }}
              >
                <span style={{ color: '#fff' }}>+</span>
              </View>
              <Text
                style={{
                  color: '#33A7E8',
                  fontFamily: theme.fontConfig.medium.fontFamily,
                  fontSize: 16,
                  marginBottom: 3,
                }}
              >
                Add Products
              </Text>
            </View>
          }
          iconStyles={{
            padding: 10,
            marginHorizontal: 2,
            marginVertical: 4,
            fontFamily: theme.fontConfig.bold.fontFamily,
            color: colors.steelBlue.color,
            cursor: 'pointer',
            flexDirection: 'row',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            borderRadius: 4,
            backgroundColor: 'inherit',
          }}
          event="click"
          arrow={false}
          position={['bottom left', 'bottom right']}
          content={
            <View
              style={{
                backgroundColor: theme.dropDown.background,
                borderWidth: 1,
                borderColor: colors.chineseWhite.primary,
                borderRadius: 6,
                borderStyle: 'solid',
              }}
            >
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    onPress={() => {
                      setIsOpenDrawer({
                        open: true,
                        type: 'new',
                      });
                      setPopup(false);
                    }}
                    style={{
                      flexDirection: 'row',
                      paddingHorizontal: 15,
                      paddingVertical: 10,
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                      alignItems: 'center',
                    }}
                  >
                    <Icon
                      type={'feather'}
                      name={'plus-circle'}
                      size={18}
                      color={hovered ? '#33A7E8' : theme.text.primary}
                      style={{
                        marginTop: 2,
                        fontWeight: 'bold',
                      }}
                    />
                    <Text
                      style={{
                        fontSize: 16,
                        marginLeft: 5,
                        color: hovered ? '#33A7E8' : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      Add Product
                    </Text>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    onPress={goToUploadProduct}
                    style={{
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.UploadIcon}
                        colors={{
                          fill: hovered ? '#33A7E8' : theme.text.primary,
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered ? '#33A7E8' : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Bulk Upload
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setCategoryEdit(true);
                      setCategoryActionType('assign');
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          svg={Z_SVGS.PencilLarge}
                          colors={{
                            fill: hovered ? '#33A7E8' : theme.text.primary,
                          }}
                          height={25}
                          width={25}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            paddingLeft: 3,
                            color: hovered ? '#33A7E8' : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Assign Category
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    onPress={downloadProductList}
                    style={{
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <CustomSvg
                        svg={SVGS.Download}
                        height={18.5}
                        width={18.5}
                        colors={{
                          fill: hovered ? '#33A7E8' : '#3E3C3C',
                        }}
                      />
                      <Text
                        style={[
                          styles.listText,
                          {
                            color: hovered ? '#33A7E8' : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Download Products
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setEnableProducts(true);
                      setDisableProducts(false);
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          svg={SVGS.CheckTick}
                          colors={{
                            fill: hovered ? '#33A7E8' : theme.text.primary,
                          }}
                          height={25}
                          width={25}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            paddingLeft: 3,
                            color: hovered ? '#33A7E8' : theme.text.primary,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Enable Products
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setDisableProducts(true);
                      setEnableProducts(false);
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          //@ts-ignore
                          svg={SVGS.BlockSvg}
                          colors={{}}
                          height={25}
                          width={25}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            paddingLeft: 3,
                            color: '#DD360C',
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Disable Products
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
              <Hoverable>
                {({ hovered }) => (
                  <Pressable
                    style={{
                      backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                      borderColor: hovered ? '#78c4ef' : 'transparent',
                    }}
                    onPress={() => {
                      setCategoryEdit(true);
                      setCategoryActionType('remove');
                      setPopup(false);
                    }}
                  >
                    <View style={[styles.listItem]}>
                      <View style={{ marginLeft: -3 }}>
                        <CustomSvg
                          //@ts-ignore
                          svg={SVGS.DeleteIcon}
                          colors={{
                            fill: '#DD360C',
                          }}
                          height={25}
                          width={25}
                        />
                      </View>

                      <Text
                        style={[
                          styles.listText,
                          {
                            paddingLeft: 3,
                            color: '#DD360C',
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          },
                        ]}
                      >
                        Remove Category
                      </Text>
                    </View>
                  </Pressable>
                )}
              </Hoverable>
            </View>
          }
        />
      )}
    </Hoverable>
  );
};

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
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
  },
});
