import { FlashList } from '@shopify/flash-list/src';
import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  Text,
  TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { MultilevelCheckboxItem } from './multilevel-checkbox';
import { SelectCategoryItem } from './type';

const mockCategories = [
  {
    id: 252,
    name: 'Dairy',
    categoryCode: 'DRY',
    description: 'Dairy',
    parentId: 219,
    productsCount: 12,
    children: [
      {
        id: 253,
        name: 'Oil',
        categoryCode: 'OIL',
        description: 'OIL',
        parentId: 252,
        productsCount: 12,
        children: [
          {
            id: 2531,
            name: 'Oil Sub1',
            categoryCode: 'OILSub1',
            description: 'OILSub1',
            parentId: 253,
            productsCount: 12,
            children: [
              {
                id: 25311,
                name: 'Oil Sub Sub1',
                categoryCode: 'OILSubSub1',
                description: 'OILSubSub1',
                parentId: 2531,
                productsCount: 12,
                children: [],
              },
            ],
          },
          {
            id: 2532,
            name: 'Oil Sub2',
            categoryCode: 'OILSub2',
            description: 'OILSub2',
            parentId: 253,
            productsCount: 12,
            children: [],
          },
          {
            id: 2533,
            name: 'Oil Sub3',
            categoryCode: 'OILSub3',
            description: 'OILSub3',
            parentId: 253,
            productsCount: 12,
            children: [],
          },
          {
            id: 2534,
            name: 'Oil Sub4',
            categoryCode: 'OILSub4',
            description: 'OILSub4',
            parentId: 253,
            productsCount: 12,
            children: [],
          },
          {
            id: 2535,
            name: 'Oil Sub5',
            categoryCode: 'OILSub5',
            description: 'OILSub5',
            parentId: 253,
            productsCount: 12,
            children: [
              {
                id: 25351,
                name: 'Oil Sub Sub5',
                categoryCode: 'OILSubSub5',
                description: 'OILSubSub5',
                parentId: 253,
                productsCount: 12,
                children: [],
              },
            ],
          },
        ],
      },
      {
        id: 21231,
        name: 'Oil1',
        categoryCode: 'OIL1',
        description: 'OIL1',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
      {
        id: 21232,
        name: 'Oil2',
        categoryCode: 'OIL2',
        description: 'OIL2',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
      {
        id: 21233,
        name: 'Oil3',
        categoryCode: 'OIL3',
        description: 'OIL3',
        parentId: 252,
        productsCount: 12,
        children: [],
      },
    ],
  },
  {
    id: 250,
    name: 'Others',
    categoryCode: 'OTHERS',
    description: 'Others',
    parentId: 219,
    productsCount: 8,
    children: [
      {
        id: 251,
        name: 'Misc',
        categoryCode: 'MISC',
        description: 'Misc',
        parentId: 250,
        productsCount: 8,
        children: [],
      },
    ],
  },
  {
    id: 248,
    name: 'Masala',
    categoryCode: 'MASALA',
    description: 'Masala',
    parentId: 219,
    productsCount: 8,
    children: [
      {
        id: 249,
        name: 'Garam masala',
        categoryCode: 'GARAM-MASALA',
        description: 'Garam masala',
        parentId: 248,
        productsCount: 8,
        children: [],
      },
    ],
  },
  {
    id: 221,
    name: 'Vegetables ',
    categoryCode: 'VEG01',
    description: 'All Vegetables',
    parentId: 219,
    productsCount: 5,
    children: [
      {
        id: 246,
        name: 'Leafy',
        categoryCode: 'LFY',
        description: 'veg',
        parentId: 221,
        productsCount: 5,
        children: [],
      },
    ],
  },
  {
    id: 220,
    name: 'Crops',
    categoryCode: 'Crop',
    description: 'Crops',
    parentId: 219,
    productsCount: 5,
    children: [
      {
        id: 247,
        name: 'Seasonal',
        categoryCode: 'Seasonal',
        description: 'Seasonal',
        parentId: 220,
        productsCount: 5,
        children: [
          {
            id: 2471,
            name: 'Seasonal 1',
            categoryCode: 'Seasonal1',
            description: 'Seasonal1',
            parentId: 247,
            productsCount: 5,
            children: [
              {
                id: 2471,
                name: 'Seasonal 1',
                categoryCode: 'Seasonal1',
                description: 'Seasonal1',
                parentId: 2471,
                productsCount: 5,
                children: [],
              },
              {
                id: 2472,
                name: 'Seasonal 2',
                categoryCode: 'Seasonal2',
                description: 'Seasonal2',
                parentId: 2471,
                productsCount: 5,
                children: [
                  {
                    id: 24721,
                    name: 'Seasonal 2 Sub 1',
                    categoryCode: 'Seasonal2Sub1',
                    description: 'Seasonal2Sub1',
                    parentId: 2472,
                    productsCount: 5,
                    children: [
                      {
                        id: 247211,
                        name: 'Seasonal 2 Sub 1 Sub 1',
                        categoryCode: 'Seasonal2Sub1Sub1',
                        description: 'Seasonal2Sub1Sub1',
                        parentId: 24721,
                        productsCount: 5,
                        children: [
                          {
                            id: 2472111,
                            name: 'Seasonal 2 Sub 1 Sub 1 Sub 1',
                            categoryCode: 'Seasonal2Sub1Sub1Sub1',
                            description: 'Seasonal2Sub1Sub1',
                            parentId: 247211,
                            productsCount: 5,
                            children: [
                              {
                                id: 24721111,
                                name: 'Seasonal 2 Sub 1 Sub 1 Sub 1 SubCategory 1',
                                categoryCode:
                                  'Seasonal2Sub1Sub1Sub1SubCategory 1',
                                description: 'Seasonal2Sub1Sub1SubCategory 1',
                                parentId: 2472111,
                                productsCount: 5,
                                children: [],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const CategorySelectionScreen = () => {
  const [categoryData, setCategoryData] = React.useState<SelectCategoryItem[]>(
    []
  );
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const onCheckBoxPress = (currentId: string) => {
    if (selectedIds.includes(currentId)) {
      const filterIds = selectedIds.filter((id) => id !== currentId);
      setSelectedIds(filterIds);
    } else {
      setSelectedIds((prev) => [...prev, currentId]);
    }
  };

  const modifyCategory = (category: SelectCategoryItem[]) => {
    const tempCategoryData = [...category];
    for (let i = 0; i < tempCategoryData.length; i++) {
      tempCategoryData[i].categoryHeirarchy = tempCategoryData[i].name;
      recurseCategory(tempCategoryData[i]);
    }
    return tempCategoryData;
  };

  const recurseCategory = (category: SelectCategoryItem) => {
    category.isSelected = false;
    category.categoryHeirarchy = `${category.categoryHeirarchy}-${category.name}`;
    if (category.children.length) {
      for (let i = 0; i < category.children.length; i++) {
        recurseCategory(category.children[i]);
      }
    }
  };

  const RecurseRender: React.FC<{
    categoryItem: SelectCategoryItem;
  }> = ({ categoryItem }) => {
    const [isExpanded, setIsExpanded] = React.useState<boolean>(true);
    // const isExpanded = useSharedValue(true);
    if (categoryItem.children.length) {
      return (
        <View
          style={[globalStyles.flex1, globalStyles.mL16, globalStyles.gap16]}
        >
          <Divider
            style={[
              globalStyles.divider,
              {
                backgroundColor: colors['lightTheme'].black,
                width: ACTUAL_WIDTH,
              },
            ]}
          />
          <TouchableOpacity
            style={[
              globalStyles.flex1,
              globalStyles.flexRow,
              globalStyles.gap18,
            ]}
            onPress={() => {
              setIsExpanded((prev) => !prev);
            }}
          >
            <Icon
              name={isExpanded ? 'up' : 'down'}
              type={'antdesign'}
              size={20}
              color={colors['lightTheme'].midGrey}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {categoryItem.name}
            </Text>
          </TouchableOpacity>

          {isExpanded &&
            categoryItem.children.map((cItem) => (
              <RecurseRender categoryItem={cItem} />
            ))}
        </View>
      );
    }

    return (
      <MultilevelCheckboxItem
        item={categoryItem}
        selectedIds={selectedIds}
        onPress={onCheckBoxPress}
      />
    );
  };

  const renderItem = ({ item }: { item: SelectCategoryItem }) => {
    return (
      <View
        style={[globalStyles.flex1, globalStyles.borderRd16, globalStyles.pH16]}
      >
        <Text
          style={[
            globalStyles.mV12,
            globalStyles.ttHovesDemiBold10,
            {
              color: colors['lightTheme'].primaryTextBlack,
              letterSpacing: 1.2,
            },
          ]}
        >
          {item.name}
        </Text>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          style={[
            globalStyles.flex1,
            globalStyles.borderRd12,
            globalStyles.borderWidth1,
            {
              backgroundColor: colors['lightTheme'].white,
              borderColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
          contentContainerStyle={[
            globalStyles.flexColumn,
            globalStyles.gap28,
            globalStyles.pH12,
            globalStyles.pV12,
            globalStyles.borderWidth1,
            globalStyles.borderRd12,
            {
              backgroundColor: colors['lightTheme'].white,
              borderColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        >
          {item.children.map((cItem) => (
            <RecurseRender categoryItem={cItem} />
          ))}
        </ScrollView>
      </View>
    );
  };

  React.useEffect(() => {
    const modifiedCategoryData = modifyCategory(mockCategories);
    setCategoryData(modifiedCategoryData);
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={'Category-Selection'}
        headerTextWidth={ACTUAL_WIDTH * 0.8}
        containerStyles={[globalStyles.borderSolidBottomWidth1]}
      />
      <FlashList
        scrollEnabled
        data={categoryData}
        renderItem={renderItem}
        estimatedItemSize={20}
        extraData={selectedIds}
      />
    </View>
  );
};
