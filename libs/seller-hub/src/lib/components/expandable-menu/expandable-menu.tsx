import { useState, useRef, useCallback, useEffect, ReactNode } from 'react';
import { View, Text } from '../../common';
import './expandable-menu.scss';

export interface ExpandableMenuItem {
  id: string;
  content: ReactNode;
}

interface ExpandableMenuProps {
  // Main content that's always visible
  mainContent: ReactNode;

  // Additional items to show in the popup
  additionalItems: ExpandableMenuItem[];

  // Custom trigger component (defaults to "+X" format)
  triggerComponent?: (
    count: number,
    onToggle: (e: React.MouseEvent) => void,
  ) => ReactNode;

  // Custom render function for popup items
  renderPopupItem?: (item: ExpandableMenuItem, index: number) => ReactNode;

  // Whether to show the component at all
  isVisible?: boolean;

  // Custom CSS classes
  className?: string;
  triggerClassName?: string;
  popupClassName?: string;
  popupItemClassName?: string;

  // Unique key for forcing re-renders (like productVariantId in original)
  uniqueKey?: string | number;
}

export const ExpandableMenu: React.FC<ExpandableMenuProps> = ({
  mainContent,
  additionalItems = [],
  triggerComponent,
  renderPopupItem,
  isVisible = true,
  className = '',
  triggerClassName = '',
  popupClassName = '',
  popupItemClassName = '',
  uniqueKey,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const handleToggle = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsExpanded((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isExpanded) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isOutsidePopup =
        popupRef.current && !popupRef.current.contains(target);
      const isOutsideTrigger =
        triggerRef.current && !triggerRef.current.contains(target);

      if (isOutsidePopup && isOutsideTrigger) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isExpanded]);

  // Reset expansion state when uniqueKey changes
  useEffect(() => {
    setIsExpanded(false);
  }, [uniqueKey]);

  if (!isVisible || !mainContent) return null;

  const hasAdditionalItems = additionalItems.length > 0;

  // Default trigger component
  const defaultTriggerComponent = (
    count: number,
    onToggle: (e: React.MouseEvent) => void,
  ) => (
    <Text
      ref={triggerRef}
      className={`extra-btn font-semibold ${triggerClassName}`}
      onPress={onToggle}
    >
      +{count}
    </Text>
  );

  // Default popup item renderer
  const defaultRenderPopupItem = (item: ExpandableMenuItem, index: number) => (
    <View className={`popup-item ${popupItemClassName}`} key={item.id}>
      {item.content}
    </View>
  );

  const renderTrigger = triggerComponent || defaultTriggerComponent;
  const renderItem = renderPopupItem || defaultRenderPopupItem;

  return (
    <View className={`expandable-menu ${className}`}>
      {mainContent}

      {hasAdditionalItems && (
        <>
          <Text className="separator font-semibold">•</Text>
          <View className="menu-wrapper">
            {renderTrigger(additionalItems.length, handleToggle)}
            {isExpanded && (
              <View
                className={`popup ${popupClassName}`}
                ref={popupRef}
                key={uniqueKey}
              >
                {additionalItems.map((item, index) => renderItem(item, index))}
              </View>
            )}
          </View>
        </>
      )}
    </View>
  );
};
