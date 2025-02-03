import { Strings } from '../../../constants';
import { colors, globalStyles } from '../../../styles';
import { Text, View } from 'react-native';
import { OrderTagChip } from './order-tag-chip';
import {
  TrackEventType,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { TouchableEvent } from '../../../common';

interface OrderInfoLineProps {
  icon: JSX.Element;
  name: string;
  value?: string;
  isTags?: boolean;
  tags?: { id: number; name: string }[];
  onPressTags: () => void;
}

const TAGS_SHOW_COUNT = 3;
export const OrderInfoLine: React.FC<OrderInfoLineProps> = ({
  icon,
  name,
  value,
  isTags,
  tags,
  onPressTags,
}) => {
  const extraTagsCount = tags?.length || 0 - TAGS_SHOW_COUNT;
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  return (
    <View style={[globalStyles.flexRow, globalStyles.gap8]}>
      {icon}
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {name}
      </Text>
      {isTags ? (
        tags?.length ? (
          <TouchableEvent
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.gap4,
              globalStyles.flex1,
              globalStyles.flexWrap,
            ]}
            onPress={onPressTags}
            disabled={isDistributor}
            eventType={TrackEventType.CLICKS_TAGS}
          >
            {tags
              .slice(
                0,
                TAGS_SHOW_COUNT < tags.length ? TAGS_SHOW_COUNT : tags.length
              )
              .map((tag) => (
                <OrderTagChip key={tag.id} tagName={tag.name} />
              ))}
            {extraTagsCount > 0 && (
              <OrderTagChip tagName={`+${extraTagsCount}`} />
            )}
          </TouchableEvent>
        ) : (
          !isDistributor && (
            <TouchableEvent
              onPress={onPressTags}
              eventType={TrackEventType.CLICK_ADD}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.pH6,
                  globalStyles.pV2,
                  globalStyles.borderWidth1,
                  {
                    color: colors['lightTheme'].blueRibbon,
                    borderColor: colors['lightTheme'].blueRibbon,
                  },
                ]}
              >
                {Strings.PLUS_ADD}
              </Text>
            </TouchableEvent>
          )
        )
      ) : (
        <Text
          style={[
            globalStyles.flex1,
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {value}
        </Text>
      )}
    </View>
  );
};
