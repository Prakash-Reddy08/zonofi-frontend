import React from 'react';
import './action-list-view.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { Divider } from '../../components';

interface ActionItem {
  icon: string;
  text: string;
  textClass?: string;
  onPress: () => void;
}

interface ActionListViewProps {
  actions?: ActionItem[];
  shouldShowImage?: boolean;
  imageSrc?: string;
  containerClassName?: string;
  imageClassName?: string;
}

export const ActionListView: React.FC<ActionListViewProps> = ({
  actions = [],
  shouldShowImage = false,
  imageSrc,
  containerClassName = '',
  imageClassName = 'action-list--image',
}) => {
  return (
    <View
      className={`action-list-container ${
        shouldShowImage ? 'show-image' : ''
      } ${containerClassName}`}
    >
      <View className="action-list-inner">
        {shouldShowImage && imageSrc ? (
          <img src={imageSrc} className={imageClassName} />
        ) : (
          actions.map((action, index) => (
            <React.Fragment key={index}>
              <TouchableOpacity
                className="action-list-item"
                onPress={action.onPress}
              >
                <img src={action.icon} width={20} height={20} />
                <Text
                  className={`action-list-item--text font-regular ${action.textClass}`}
                >
                  {action.text}
                </Text>
              </TouchableOpacity>
              {index < actions.length - 1 && <Divider />}
            </React.Fragment>
          ))
        )}
      </View>
    </View>
  );
};
