import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface CustomAccordianListProps {
  activeItem: number | null;
  setActiveItem: (val: number | null) => void;
  data: AccordionItem[];
  verticalSpacing?: number;
  horizontalSpacing?: number;
}

export interface AccordionItem {
  title: JSX.Element;
  content: JSX.Element;
  disabled?: boolean;
}

export const CustomAccordianList: React.FC<CustomAccordianListProps> = ({
  activeItem,
  setActiveItem,
  data,
  verticalSpacing = 0,
  horizontalSpacing = 0,
}) => {
  const toggleAccordion = (index: number) => {
    setActiveItem(activeItem === index ? null : index);
  };

  return (
    <View>
      {data.map((item, index) => (
        <View
          key={index}
          style={[
            {
              marginVertical: verticalSpacing,
              marginHorizontal: horizontalSpacing,
            },
            styles.item,
            activeItem === index ? styles.activeItem : styles.inActiveItem,
          ]}
        >
          <TouchableOpacity
            onPress={() => toggleAccordion(index)}
            disabled={item.disabled}
          >
            {item.title}
          </TouchableOpacity>
          {activeItem === index && item.content}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    borderWidth: 1,
    borderRadius: 8,
  },
  activeItem: {
    borderColor: colors.grey.color,
    shadowColor: colors.black.color,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { height: 4, width: 0 },
  },
  inActiveItem: {
    borderColor: colors.chineseWhite.primary,
  },
});

export default CustomAccordianList;
