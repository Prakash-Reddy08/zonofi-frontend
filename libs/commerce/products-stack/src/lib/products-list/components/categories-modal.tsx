import React, { useState, useContext, useEffect, useMemo } from 'react';
import { Text, TouchableOpacity, View, ScrollView } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  CategoryFilterItem,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useAssignCategoryToProductMutation,
  useGetCategoriesMutation,
} from '@zonofi/seller-rtk-store';
import { CustomPopUp, SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';

interface CategoriesModalProps {
  categoryActionType?: 'assign' | 'remove';
  productId: number;
}

const CategoriesModal: React.FC<CategoriesModalProps> = ({
  categoryActionType = 'assign',
  productId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCategoriesReq, getCategoriesRes] = useGetCategoriesMutation();
  const [assignCategoryReq, assignCategoryRes] =
    useAssignCategoryToProductMutation();

  const [popup, setPopup] = useState(false);
  const [categoriesData, setCategoriesData] = useState<CategoryFilterItem[]>(
    []
  );
  const selectedCategoryIds = useMemo(
    () =>
      categoriesData
        .filter((category) => category.selected)
        .map((category) => category.categoryId),
    [categoriesData]
  );

  const handleAssignCategory = () => {
    assignCategoryReq({
      workspaceId: workspaceId,
      sellerWorkspaceId: selectedPrincipal.sellerId || workspaceId,
      categoryIds: selectedCategoryIds || [],
      productIds: [productId],
    });
  };

  const handleCategoryClick = (categoryId: number) => {
    setCategoriesData((prevData) =>
      prevData.map((category) =>
        category.categoryId === categoryId
          ? { ...category, selected: !category.selected }
          : category
      )
    );
  };

  const handleClearAll = () => {
    setCategoriesData((prevData) =>
      prevData.map((category) => ({ ...category, selected: false }))
    );
  };

  const renderCategoriesModel = () => {
    return (
      <View
        style={[
          {
            borderColor: colors.chineseWhite.primary,
            backgroundColor: theme.dropDown.background,
            position: 'relative',
            bottom: '2px',
          },
          styles['modelContainer'],
        ]}
      >
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
            padding: 10,
            borderBottomWidth: 1,
            borderColor: '#d9d9d9',
            borderStyle: 'solid',
          }}
        >
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            Categories
          </Text>
          <TouchableOpacity
            style={{
              padding: 0,
              margin: 0,
            }}
            onPress={handleClearAll}
          >
            <Text
              style={{
                color: '#DD360C',
                fontWeight: '600',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Clear All
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          style={{ height: 378, width: '100%', padding: 10 }}
          contentContainerStyle={{ flexDirection: 'column', gap: 12 }}
          showsVerticalScrollIndicator={true}
        >
          {categoriesData.map((category) => (
            <TouchableOpacity
              key={category.categoryCode}
              style={[
                styles.categoryItem,
                {
                  backgroundColor: 'transparent',
                  borderColor: 'transparent',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px',
                },
              ]}
              onPress={() => handleCategoryClick(category.categoryId)}
            >
              <img
                src={
                  category?.selected
                    ? SHARED_SVGS.CheckedCheckboxNew
                    : SHARED_SVGS.DefaultCheckboxNew
                }
                width={20}
                height={20}
                alt=""
              />
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                {category.categoryName}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {selectedCategoryIds?.length > 0 && (
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              padding: 10,
            }}
          >
            <TouchableOpacity
              style={{
                padding: 0,
                margin: 0,
              }}
              onPress={handleAssignCategory}
            >
              <Text
                style={{
                  color: '#32A7E8',
                  fontWeight: '600',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                }}
              >
                Save
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  useEffect(() => {
    if (popup) {
      getCategoriesReq({
        workspaceId,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
        toplevelOnly: false,
        includeProductCount: true,
      });
    }
  }, [getCategoriesReq, popup, selectedPrincipal?.sellerId, workspaceId]);

  useEffect(() => {
    if (getCategoriesRes?.isSuccess && getCategoriesRes?.data) {
      console.log('test: ', getCategoriesRes?.data?.individualCategories);
      const categoriesWithSelection: CategoryFilterItem[] =
        getCategoriesRes?.data?.individualCategories?.map((category) => {
          return {
            categoryId: category?.id,
            categoryCode: category?.categoryCode,
            categoryName: category?.name,
          };
        });

      setCategoriesData(categoriesWithSelection);
    }
  }, [getCategoriesRes]);

  useEffect(() => {
    if (assignCategoryRes?.isSuccess) {
      setPopup(false);
    }
  }, [assignCategoryRes]);

  return (
    <div className="jtbd-assign-category">
      <TouchableOpacity>
        <Hoverable>
          {({ hovered }) => (
            <CustomPopUp
              open={popup}
              onOpen={() => setPopup(true)}
              onClose={() => setPopup(false)}
              icon={
                <View
                  style={[
                    styles['buttonStyle'],
                    {
                      backgroundColor: '#EBF6FD',
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: '#32A7E8',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      marginBottom: 3,
                      fontSize: 14,
                    }}
                  >
                    {categoryActionType === 'assign' ? 'Assign' : 'Remove'}
                  </Text>
                </View>
              }
              event="click"
              arrow={false}
              position={['top right', 'top right']}
              content={renderCategoriesModel()}
            />
          )}
        </Hoverable>
      </TouchableOpacity>
    </div>
  );
};

// You'll need to add these styles to your stylesheet
const styles = EStyleSheet.create({
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  modelContainer: {
    borderWidth: 1,
    borderRadius: 8,
    minWidth: 300,
    maxWidth: 400,
  },
  buttonStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    paddingHorizontal: 12,
  },
});

export default CategoriesModal;
