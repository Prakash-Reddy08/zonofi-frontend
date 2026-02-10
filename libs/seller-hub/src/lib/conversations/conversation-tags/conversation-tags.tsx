import React, { useCallback, useMemo } from 'react';
import { TagsIcon, TagsKey } from '../contstants';
import { camelCase, startCase } from 'lodash';
import { ExpandableMenu, TagChip } from '../../components';
import { View } from '../../common';
import './conversation-tags.scss';
import { ReactComponent as PlusCircle } from '@zonofi/svg-icons/plus-circle.svg';
import { hash } from '@zonofi/common';

interface ConversationTagsProps {
  customerLifeCyclePaths: string[];
  tags: string[];
  findTagType: (tag: string) => TagsKey;
  visibleCount?: number;
  onAddTag?: () => void;
}

export const ConversationTags: React.FC<ConversationTagsProps> = ({
  customerLifeCyclePaths,
  tags,
  findTagType,
  visibleCount = 2,
  onAddTag,
}) => {
  const visibleTags = tags.slice(0, visibleCount);
  const additionalTags = tags.slice(visibleCount);

  const renderTagItem = useCallback((tag: string, idx: number) => {
    const tagKey = findTagType(tag);
    return (
      <div
        className={`conversation-tags-each conversation-tags-${tagKey} font-semibold`}
        key={`${idx}-${Math.random()}`}
      >
        {TagsIcon[tagKey]} {startCase(camelCase(tag))}
      </div>
    );
  }, []);

  const renderLifeCycleItem = useCallback((lifecycle: string, idx: number) => {
    const key = hash(lifecycle, 4);
    return (
      <div
        className={`conversation-tags-each lifecycle-tag-${key} font-medium`}
        key={idx}
      >
        {startCase(camelCase(lifecycle))}
      </div>
    );
  }, []);

  const mainContent = useMemo(() => {
    const lifecycle = customerLifeCyclePaths.map((x, idx) =>
      renderLifeCycleItem(x, idx)
    );
    const tags = visibleTags.map((x, idx) => renderTagItem(x, idx));
    // if (onAddTag && visibleCount === tags.length) {
    //   tags.push(
    //     <span
    //       className="conversation-tags-each conversation-tags-add font-medium"
    //       onClick={onAddTag}
    //     >
    //       <PlusCircle />
    //       Add Tag
    //     </span>
    //   );
    // }

    return [...lifecycle, ...tags];
  }, [visibleCount, visibleTags]);

  const additionalItems = useMemo(() => {
    return additionalTags.map((x, idx) => ({
      id: `${idx}-${x}`,
      content: renderTagItem(x, idx),
    }));
  }, []);

  return (
    <ExpandableMenu
      mainContent={mainContent}
      additionalItems={additionalItems}
      triggerComponent={(count, onToggle) => (
        <View onPress={onToggle}>
          <TagChip tagName={`+${count}`} needTagIcon={false} variant="gray" />
        </View>
      )}
      className="conversation-tags"
      popupClassName="conversation-tags-popup"
      popupItemClassName="conversation-tags-popup-item"
    />
  );
};
