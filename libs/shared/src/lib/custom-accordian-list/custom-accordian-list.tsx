import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface CustomAccordianListProps {
  activeItem: number | null;
  setActiveItem: (val: number | null) => void;
  data: AccordionItem[];
  spacing?: number;
}

interface AccordionItem {
  title: JSX.Element;
  content: JSX.Element;
}

export const CustomAccordianList: React.FC<CustomAccordianListProps> = ({
  activeItem,
  setActiveItem,
  data,
  spacing = 0,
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
              marginVertical: spacing,
            },
            index === activeItem && {
              borderColor: colors.grey.color,
              borderWidth: 1,
              borderRadius: 8,
              shadowColor: colors.black.color,
              shadowOpacity: 0.08,
              shadowRadius: 12,
              shadowOffset: { height: 4, width: 0 },
            },
          ]}
        >
          <TouchableOpacity onPress={() => toggleAccordion(index)}>
            {item.title}
          </TouchableOpacity>
          {activeItem === index && item.content}
        </View>
      ))}
    </View>
  );
};

export default CustomAccordianList;
