import React, { useContext, useState } from 'react';
import { CategoryObj } from '../product-category-map/product-category-map';
import { Hoverable } from 'react-native-web-hover';
import {
  Button,
  CustomPopUp,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import { View, Text, StyleSheet } from 'react-native';
import {
  CreateCategoryDropDown,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useCreateCategoriesMutation,
  useUpdateCategoriesMutation,
} from '@zonofi/seller-rtk-store';
import { SVGS, ToastType } from '@zonofi/commerce-design-system';
import { TextField } from '@mui/material';
import { TostMsg } from '../category-list/category-list';
import _ from 'lodash';

interface CreateAndEditCategory {
  category: CategoryObj;
  isEdit: boolean;
  defaultOpen: boolean;
  setEditPopup: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  loadData: () => void;
}

export const CreateAndEditCategory: React.FC<CreateAndEditCategory> = ({
  category,
  isEdit,
  defaultOpen,
  setEditPopup,
  setToastMsg,
  loadData,
}) => {
  const [popup, setPopup] = useState({
    open: false,
    id: '',
  });
  const [createCategory, createCategoryResponse] =
    useCreateCategoriesMutation();
  const [updateCategory, updateCategoryResponse] =
    useUpdateCategoriesMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;

  React.useEffect(() => {
    if (createCategoryResponse?.data?.id && createCategoryResponse?.isSuccess) {
      loadData();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Created Sub-Category Successfully',
        title: ToastType.SUCCESS,
      });
    } else if (
      createCategoryResponse?.isError ||
      (createCategoryResponse?.isSuccess &&
        _.isUndefined(createCategoryResponse?.data?.id))
    ) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
    }
    if (updateCategoryResponse?.data?.id && updateCategoryResponse?.isSuccess) {
      loadData();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Category Updated Successfully',
        title: ToastType.SUCCESS,
      });
    } else if (
      updateCategoryResponse?.isError ||
      (updateCategoryResponse?.isSuccess &&
        _.isUndefined(updateCategoryResponse?.data?.id))
    ) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Category Updated Successfully',
        title: ToastType.SUCCESS,
      });
    }
  }, [createCategoryResponse, updateCategoryResponse]);

  const categoryFileds: CreateCategoryDropDown = {
    categoryName: {
      id: 1,
      name: 'subCategoryName',
      label: 'Sub-Category Name',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
    },
    code: {
      id: 2,
      name: 'code',
      label: 'Code',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
    },
    description: {
      id: 3,
      name: 'description',
      label: 'Description',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: false,
    },
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [categoryName, setCategoryName] = useState({
    value: '',
    error: false,
    errorType: '',
  });
  const [categoryCode, setCategoryCode] = useState({
    value: '',
    error: false,
    errorType: '',
  });
  const [description, setDescription] = useState({
    error: false,
    errorType: '',
    value: '',
  });

  const inputItem: any = {
    subCategoryName: categoryName,
    code: categoryCode,
    description: description,
  };

  const inputMethods: any = {
    subCategoryName: setCategoryName,
    code: setCategoryCode,
    description: setDescription,
  };
  const isButtonEnabled =
    categoryName?.value?.length > 2 && categoryCode?.value?.length > 2;

  React.useEffect(() => {
    if (isEdit) {
      setCategoryName({
        ...categoryName,
        value: category?.categoryName,
      });
      setCategoryCode({
        ...categoryCode,
        value: category?.categoryCode,
      });
      setDescription({
        ...description,
        value: category?.description ?? '',
      });
    }
  }, []);

  return (
    <Hoverable>
      {({ hovered }) => (
        <CustomPopUp
          open={popup?.id === category?.id?.toString() || defaultOpen}
          onOpen={() => {
            setPopup({
              open: true,
              id: category?.id?.toString(),
            });
          }}
          onClose={() => {
            setPopup({
              open: false,
              id: '',
            });
            setEditPopup({
              open: false,
              id: '',
            });
            setCategoryName({
              error: false,
              value: '',
              errorType: '',
            });
            setCategoryCode({
              error: false,
              value: '',
              errorType: '',
            });
          }}
          icon={
            !defaultOpen ? (
              <View
                style={[
                  styles.buttonStyle,
                  {
                    width: 165,
                    marginBottom: 1.5,
                    backgroundColor:
                      hovered || popup?.id === category?.id?.toString()
                        ? '#e8f4fb'
                        : 'transparent',
                    borderColor:
                      hovered || popup?.id === category?.id?.toString()
                        ? '#78c4ef'
                        : 'transparent',
                  },
                ]}
              >
                <Text
                  style={{ color: '#33A7E8', fontSize: 26, marginRight: 3 }}
                >
                  +
                </Text>
                <Text
                  style={{
                    color: '#33A7E8',
                    fontFamily: theme.fontConfig.medium.fontFamily,
                    fontSize: 14,
                  }}
                >
                  Add Sub-Category
                </Text>
              </View>
            ) : (
              <View />
            )
          }
          iconStyles={{
            padding: isEdit ? 0 : 10,
            marginHorizontal: isEdit ? 0 : 2,
            marginVertical: isEdit ? 0 : 4,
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
              style={[
                {
                  borderColor: colors.chineseWhite.primary,
                },
                styles.modelContainer,
              ]}
            >
              <Text
                style={[
                  {
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    marginBottom: 16,
                  },
                ]}
              >
                {isEdit ? 'Edit Category' : 'Add Sub-Category'}
              </Text>
              <View style={{ flexDirection: 'column' }}>
                {Object.keys(categoryFileds)?.map((key, index) => {
                  //@ts-ignore
                  const item = categoryFileds[key];
                  return (
                    <View style={{ marginBottom: 16 }}>
                      <TextField
                        variant="outlined"
                        inputProps={{
                          style: { fontSize: 13 },
                          maxLength: 100,
                        }}
                        InputLabelProps={{ style: { fontSize: 13 } }}
                        InputProps={{
                          sx: { borderRadius: '10px' },
                        }}
                        label={
                          isEdit && index === 0 ? 'Category Name' : item?.label
                        }
                        name={item?.name}
                        id={item?.name}
                        key={item?.id}
                        autoFocus={false}
                        placeholder={item?.placeholder}
                        required={item?.required}
                        onChange={(e) =>
                          inputMethods[item?.name]({
                            ...inputItem[item?.name],
                            value: e.target.value,
                          })
                        }
                        value={inputItem[item?.name]?.value}
                        onBlur={() => {
                          const isEmpty = _.isEmpty(
                            inputItem[item?.name]?.value
                          );
                          const isInvalid =
                            inputItem[item?.name]?.value?.length < 3;
                          const error = isEmpty || isInvalid;
                          const errorType = isEmpty
                            ? 'required'
                            : isInvalid
                              ? 'invalid'
                              : '';
                          item?.name !== 'description' &&
                            inputMethods[item?.name]({
                              value: inputItem[item?.name]?.value,
                              error,
                              errorType,
                            });
                        }}
                        disabled={item?.disabled}
                        style={{
                          flex: 1,
                          marginLeft: 5,
                          marginRight: 5,
                          borderRadius: 6,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                        error={inputItem[item?.name]?.error}
                        helperText={
                          inputItem[item?.name]?.errorType === 'required'
                            ? 'Required field'
                            : inputItem[item?.name]?.errorType === 'invalid'
                              ? 'Invalid'
                              : null
                        }
                      />
                    </View>
                  );
                })}

                <View style={styles.button2}>
                  <Button
                    variant={'gradient'}
                    text={isEdit ? 'Save' : 'Add'}
                    onPress={() => {
                      if (isEdit) {
                        updateCategory({
                          languageCode: 'en',
                          name: categoryName.value,
                          categoryCode: categoryCode.value,
                          description: description.value,
                          categoryId: category?.id,
                          workspaceId,
                          sellerWorkspaceId,
                        });
                      } else {
                        if (
                          category?.productCount &&
                          category?.productCount > 0 &&
                          category?.childrenData?.length === 0
                        ) {
                          setToastMsg({
                            toast: true,
                            toastType: ToastType.ERROR,
                            msg: `${category?.categoryName} is assign to ${
                              category?.productCount
                            } product${
                              category?.productCount === 1 ? '' : 's'
                            }. you can not create Sub-Category which already assigned to the product`,
                            title: ToastType.ERROR,
                          });
                          setTimeout(() => {
                            setToastMsg((prevState) => ({
                              ...prevState,
                              title: '',
                              msg: '',
                              toast: false,
                            }));
                          }, 5000);
                        } else {
                          createCategory({
                            workspaceId,
                            sellerWorkspaceId,
                            languageCode: 'en',
                            name: categoryName.value,
                            categoryCode: categoryCode.value,
                            description: description.value,
                            parentId: category?.id,
                          });
                        }
                      }
                    }}
                    disabled={!isButtonEnabled}
                    style={styles.buttonContainer}
                    gradientColors={
                      isButtonEnabled
                        ? Object.values(theme.gradientButton)
                        : ['#999', '#999']
                    }
                    textStyle={[
                      styles.buttonText,
                      { fontFamily: theme.fontConfig.regular.fontFamily },
                    ]}
                  />
                </View>
              </View>
            </View>
          }
        />
      )}
    </Hoverable>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 33,
    width: 117,
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
  modelContainer: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2, // This is for Android
    display: 'flex',
    flexDirection: 'column',
    borderWidth: 1,
    borderRadius: 6,
    borderStyle: 'solid',
    width: 392,
    height: 'auto',
    padding: 8,
  },
  button: {
    height: 56,
    borderRadius: 6,
    justifyContent: 'center',
  },
  button2: {
    height: 42,
    width: '100%',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    borderRadius: 6,
    height: 42,
    width: 364,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default CreateAndEditCategory;
