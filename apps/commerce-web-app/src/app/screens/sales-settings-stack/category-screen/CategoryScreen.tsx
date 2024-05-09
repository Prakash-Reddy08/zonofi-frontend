import {
  Button,
  CustomPopUp,
  CustomSvg,
  Environment,
  LinearGradientCard,
  TableSkeleton,
  ThemeContext,
  colors,
  fontConfig,
  getConfigValue,
  highlight,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext, useMemo } from 'react';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getAppliedFilters,
  getConfigByDrawerKey,
  getConfigByTableKey,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  updatePaginationKey,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetHeadDivisionsQuery,
  useGetCategoriesMutation,
  getWorkspaceId,
  useCreateCategoriesMutation,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { TextField } from '@mui/material';

import {
  DivisionSearchCard,
  CategoryList,
} from '@zonofi/commerce-masters-stack';

import { StyleSheet, Text, View } from 'react-native';

import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';

import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { useLocation } from 'react-router-dom';

interface CategoryInputField {
  id: number;
  name: string;
  label: string;
  placeholder: string;
  disabled: boolean;
  errorType: string;
  required: boolean;
  onChange: (val: string) => void;
  error: boolean;
}

interface CreateCategory {
  categoryName: CategoryInputField;
  code: CategoryInputField;
}

export const CategoryScreen: React.FC = () => {
  const [listDivisionAPI, listDivisionAPIResponse] = useLazyGetDivisionsQuery();
  const [search, searchResponse] = useLazyGetDivisionsQuery();

  const [getCategories, categoriesResponse] = useGetCategoriesMutation();

  const [createCategory, createCategoryResponse] =
    useCreateCategoriesMutation();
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

  const categoryFileds: CreateCategory = {
    categoryName: {
      id: 1,
      name: 'categoryName',
      label: 'Category Name',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
      onChange: (val) => {
        setCategoryName({
          ...categoryName,
          value: val,
        });
      },
      error: false,
    },
    code: {
      id: 2,
      name: 'code',
      label: 'Code',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
      onChange: (val) => {
        setCategoryCode({
          ...categoryCode,
          value: val,
        });
      },
      error: false,
    },
  };

  const inputValues = {
    categoryName: categoryName.value,
    code: categoryCode.value,
  };

  const onChangeFunc = {
    categoryName: (val) => {
      setCategoryName({
        ...categoryName,
        value: val,
      });
    },
    code: (val) => {
      setCategoryCode({
        ...categoryCode,
        value: val,
      });
    },
  };

  const [listHeadDivisionAPI, listHeadDivisionAPIResponse] =
    useLazyGetHeadDivisionsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  const [popup, setPopup] = useState(false);

  const workspaceId = useAppSelector(getWorkspaceId);

  const sellerWorkspaceId = selectedPrincipal?.sellerId;

  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [selectedTab, setSelectedTab] = useState(1);
  const tabs = ['Parent Categories', 'Categories'];
  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });

  const divisionDrawerConfig = useAppSelector(
    getConfigByDrawerKey('DivisionDrawer')
  );
  const [selectedCategoryDetails, setSelectedCategoryDetails] = useState();
  const [selectedParentCategoryDetails, setSelectedParentCategoryDetails] =
    useState();

  const categoryColumnConfig = useAppSelector(getConfigByTableKey('category'));

  const getData = (filter?: { stateId: any }) => {
    getCategories({
      workspaceId,
      sellerWorkspaceId,
      pageSize: pageDetails,
      pageNo: pageNo,
      toplevelOnly: true,
      includeProductCount: true,
      sortOrder: sortBy,
    });
  };

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleSearch = async (eventType: string) => {
    const params = {
      workspaceId: workspaceId,
      searchKey: searchTerm,
    };

    try {
      if (searchTerm) {
        if (eventType === 'searchTerm') {
          await search(params);
        } else {
          // const res = await searchEnter(params);
          // if (res?.data?.divisions) {
          //   setIsSearchShow(true);
          // }
        }
      }
    } catch (error) {
      // Handle any errors that occur during the search
      console.error('Error occurred during search:', error);
    }
  };

  useEffect(() => {
    if (searchTerm) {
      setShowSearchCard(true);
      handleSearch('searchTerm');
    }
  }, [workspaceId, searchTerm]);

  // useEffect(() => {
  //   if (searchEnterResponse?.data?.divisions) {
  //     setIsSearchShow(true);
  //   }
  // }, [searchEnterResponse]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
  };

  useEffect(() => {
    setPageNo(1);
  }, [searchTerm, Object.keys(appliedFilters)?.length]);

  useEffect(() => {
    getData();
  }, [
    sellerWorkspaceId,
    pageDetails,
    pageNo,
    // sortBy,
    // sortDirection,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <DivisionSearchCard
        name={highlight(item?.name ?? '-', searchKey)}
        code={highlight(item?.code ?? '-', searchKey)}
        customers={item?.numberOfCustomer ?? '-'}
        state={item?.state?.name ?? '-'}
      />
    );
  };

  const createCategoryPopup = (
    props: { name: string; label: string },
    type: string,
    parentId?: number
  ) => (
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
                  backgroundColor:
                    hovered || popup
                      ? theme.enableEdit
                        ? 'rgb(33, 34, 43)'
                        : '#4481B41A'
                      : 'transparent',
                  borderColor:
                    hovered || popup
                      ? theme.enableEdit
                        ? '#474747'
                        : '#4481B480'
                      : 'transparent',
                },
              ]}
            >
              <Text
                style={{
                  color: theme.enableEdit ? theme.input.label : '#4481B4',
                  fontFamily: theme.fontConfig.medium.fontFamily,
                }}
              >
                Add Category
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
                backgroundColor: theme.dropDown.background,
                borderWidth: 1,
                borderColor: colors.chineseWhite.primary,
                borderRadius: 6,
                borderStyle: 'solid',
                width: 392,
                height: 241,
                padding: 8,
              }}
            >
              <Text
                style={[
                  {
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    marginBottom: 14,
                  },
                ]}
              >
                {type === 'category' ? 'Add Category' : 'Add Sub-Category'}
              </Text>
              <View style={{ flexDirection: 'column' }}>
                {Object.keys(categoryFileds)?.map((key) => {
                  const item = categoryFileds[key];
                  return (
                    <View style={{ marginBottom: 12 }}>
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
                        label={item?.label}
                        name={item?.name}
                        id={item?.name}
                        key={item?.id}
                        placeholder={item?.placeholder}
                        required={item?.required}
                        onChange={(e) =>
                          onChangeFunc[item?.name](e?.target?.value)
                        }
                        value={inputValues[item?.name]}
                        onBlur={() => {
                          // const isEmpty = _.isEmpty(
                          //   createSubCategoryDetails[item?.name]
                          // );
                          // const isInvalid =
                          //   createSubCategoryDetails[item?.name]?.length < 3;
                          // const error = isEmpty || isInvalid;
                          // const errorType = isEmpty
                          //   ? 'required'
                          //   : isInvalid
                          //   ? 'invalid'
                          //   : '';
                          // setCategoryFileds({
                          //   ...categoryFileds,
                          //   [item?.name]: {
                          //     ...categoryFileds[item?.name],
                          //     error,
                          //     errorType,
                          //   },
                          // });
                        }}
                        disabled={item?.disabled}
                        style={{
                          flex: 1,
                          marginLeft: 5,
                          marginRight: 5,
                          borderRadius: 6,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                        error={item.error}
                        helperText={
                          item?.errorType === 'required'
                            ? 'Required field'
                            : item?.errorType === 'invalid'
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
                    text={'Add'}
                    onPress={() => {
                      createCategory({
                        workspaceId,
                        languageCode: 'en',
                        name: categoryName.value,
                        categoryCode: categoryCode.value,
                        description: 'Chips made of potato in pamoline oil',
                        parentId: parentId ?? 3,
                      });
                    }}
                    disabled={false}
                    style={styles.buttonContainer}
                    gradientColors={Object.values(theme.gradientButton)}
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

  const CreateCategoryDropdown = (props: { name: string; label: string }) => {
    return createCategoryPopup(props, 'category');
  };

  const CreateSubCategoryDropdoen = () => {
    return createCategoryPopup(
      { name: 'subCategory', label: 'Add Sub-Category' },
      'subCategory'
    );
  };

  const onClickEdit = (selectedDivisionId: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
  };

  const resetSelected = () => {};

  useEffect(() => {
    if (location?.state && location?.state?.selectedTab === 0) {
      setSelectedTab(0);
    }
  }, [location]);

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        borderRadius: 4,
        overflow: 'hidden',
        flex: 1,
        height: '100%',
        margin: 8,
      }}
    >
      <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
        <CustomHeader
          left={['heading']}
          right={
            selectedTab === 0
              ? ['other']
              : ['search', 'other', 'break', 'pagination']
          }
          heading={{ text: 'Categories' }}
          pagination={{
            startRecord: listDivisionAPIResponse?.data?.startRecord ?? 0,
            endRecord: listDivisionAPIResponse?.data?.endRecord ?? 0,
            totalRecords: listDivisionAPIResponse.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              listDivisionAPIResponse?.data?.totalRecords / pageDetails
            ),
            setPageSize: onSelectPage,
            pageSize: pageDetails,
          }}
          filter={{}}
          tabs={{
            setSelectedTab: setSelectedTab,
            selectedTab: selectedTab,
            tabContent: tabs,
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: searchResponse?.data?.divisions,
            showSearchCard: showSearchCard,
            placeholderText: 'Search by Category Name, Category Code ....',
            isLoading: searchResponse?.isLoading,
          }}
          iconViewColor={theme.table.linearGradient.primary}
          extraJSXElements={
            isZonoDigital &&
            loggedInUserType === 'principal' && [
              <CreateCategoryDropdown
                name="category"
                label="Add New Category"
              />,
            ]
          }
        />
        <AppliedSmartFilterView />
      </View>
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          zIndex: -1,
          flex: 1,
        }}
      >
        {categoriesResponse?.isLoading ? (
          <View style={{ height: '83%' }}>
            <TableSkeleton columnCount={5} />
          </View>
        ) : !_.isEmpty(categoriesResponse?.data?.categories) ? (
          <CategoryList
            data={categoriesResponse?.data?.categories}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            sortBy={sortBy}
            columnConfig={categoryColumnConfig}
          />
        ) : (
          <EmptyView
            image={SVGS.NoProducts}
            header={'No Categories Available.'}
            subHeader={''}
            minHeight="83vh"
          />
        )}
      </LinearGradientCard>
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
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
    ...fontConfig.default.semiBold,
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
    height: 33,
    width: 117,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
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
    marginTop: 12,
  },
});
