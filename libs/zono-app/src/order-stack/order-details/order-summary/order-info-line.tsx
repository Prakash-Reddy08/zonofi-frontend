import { Strings } from "../../../constants";
import { colors, globalStyles } from "../../../styles";
import { TouchableOpacity } from "react-native";
import { Text, View } from "react-native";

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
    const extraTagsCount = tags?.length - TAGS_SHOW_COUNT;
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
          !!tags?.length ? (
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}
              onPress={onPressTags}
            >
              {tags
                .slice(
                  0,
                  TAGS_SHOW_COUNT < tags.length ? TAGS_SHOW_COUNT : tags.length
                )
                .map((tag) => (
                  <Text
                    key={tag?.id}
                    style={[
                      globalStyles.ttHovesMedium10,
                      globalStyles.borderWidth1,
                      globalStyles.borderR45,
                      globalStyles.pH12,
                      globalStyles.pV2,
                      {
                        color: colors['lightTheme'].disabledGrey,
                        borderColor: colors['lightTheme'].pineGreen,
                      },
                    ]}
                  >
                    {tag?.name}
                  </Text>
                ))}
              {extraTagsCount > 0 && (
                <Text
                  style={[
                    globalStyles.textAlignCenter,
                    globalStyles.ttHovesMedium10,
                    { color: colors['lightTheme'].disabledGrey },
                  ]}
                >{`+${extraTagsCount}`}</Text>
              )}
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={onPressTags}>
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
            </TouchableOpacity>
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
  