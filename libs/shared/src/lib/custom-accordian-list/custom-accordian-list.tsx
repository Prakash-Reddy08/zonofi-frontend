import React from 'react';
import { View, TouchableOpacity } from 'react-native';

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
        <View key={index} style={{ marginVertical: spacing }}>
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
