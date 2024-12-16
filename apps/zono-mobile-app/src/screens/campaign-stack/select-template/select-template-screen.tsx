import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import { MessageBody } from '@zonofi/chats-native';
import {
  getWorkspaceId,
  useAppSelector,
  useGetWhatsappTemplatesMutation,
  WhatsappTemplateData,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles, TopHeader } from '@zonofi/zono-app';
import React from 'react';
import { Text, View } from 'react-native';
import { CarouselSection } from './carousel-section';
import { HeaderSection } from './header-section';
import { TemplateComponentTypeEnum } from './interface ';
const mockTemplate = [
  {
    type: 'HEADER',
    format: 'IMAGE',
    example: {
      header_handle: [
        'https://scontent.whatsapp.net/v/t61.29466-34/454162594_1252599115914453_6936796088185774744_n.png?ccb=1-7&_nc_sid=8b1bef&_nc_ohc=44B0NXZhkpMQ7kNvgG3JRzW&_nc_zt=3&_nc_ht=scontent.whatsapp.net&edm=AH51TzQEAAAA&_nc_gid=A99q-wVU3XJwfEIvX2Z_YXD&oh=01_Q5AaIAkzYA7qSKNfM_ei8IuW8d1KgS0brxLWN079c8-N9J5a&oe=678734A4',
      ],
    },
  },
  {
    type: 'BODY',
    text: '*{{2}}*\nAmazing Offer on {{3}}\n*🔥 Hurry up !!! Get your exclusive quote today.*\n\nTeam\n{{1}}',
    example: {
      body_text: [
        [
          'ZoTok Store',
          'Freedom sale',
          '15th Aug Independence day celebrations.More products',
        ],
      ],
    },
  },
  {
    type: 'CAROUSEL',
    cards: [
      {
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            example: {
              header_handle: [
                'https://scontent.whatsapp.net/v/t61.29466-34/413611507_2226770717705909_6287951848575556247_n.jpg?ccb=1-7&_nc_sid=a80384&_nc_ohc=SkWjedvcVsUQ7kNvgEG7lR6&_nc_zt=3&_nc_ht=scontent.whatsapp.net&edm=AH51TzQEAAAA&_nc_gid=A99q-wVU3XJwfEIvX2Z_YXD&oh=01_Q5AaII-b0QW41ehkgwApIvLc5l2rHEFePAnfVvFO0niCLPul&oe=67876379',
              ],
            },
          },
          {
            type: 'BODY',
            text: '*{{1}}*\nPrice - ₹{{2}}\n_Get instant quote!_ 🛒',
            example: {
              body_text: [['3 Ton Split A/c', '25,000']],
            },
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'QUICK_REPLY',
                text: 'Order now',
              },
              {
                type: 'URL',
                text: 'View Catalogue',
                url: 'https://app.zono.money/{{1}}',
                example: ['https://app.zono.money/invite'],
              },
            ],
          },
        ],
      },
      {
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            example: {
              header_handle: [
                'https://scontent.whatsapp.net/v/t61.29466-34/417775680_597893372660673_6393206039004974896_n.jpg?ccb=1-7&_nc_sid=a80384&_nc_ohc=7il_X7B3h-0Q7kNvgFZVwZm&_nc_zt=3&_nc_ht=scontent.whatsapp.net&edm=AH51TzQEAAAA&_nc_gid=A99q-wVU3XJwfEIvX2Z_YXD&oh=01_Q5AaIKr3pxb_948s2HQvJUNuieGIN4CkW_k_c72qSQ1_h1qE&oe=67875B56',
              ],
            },
          },
          {
            type: 'BODY',
            text: '*{{1}}*\nPrice - ₹{{2}}\n_Get instant quote!_ 🛒',
            example: {
              body_text: [['3 Ton Split A/c', '25,000']],
            },
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'QUICK_REPLY',
                text: 'Order now',
              },
              {
                type: 'URL',
                text: 'View Catalogue',
                url: 'https://app.zono.money/{{1}}',
                example: ['https://app.zono.money/invite'],
              },
            ],
          },
        ],
      },
      {
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            example: {
              header_handle: [
                'https://scontent.whatsapp.net/v/t61.29466-34/419620001_459448570593164_8224813260712231598_n.jpg?ccb=1-7&_nc_sid=a80384&_nc_ohc=8C58B26lK9EQ7kNvgHgeMcm&_nc_zt=3&_nc_ht=scontent.whatsapp.net&edm=AH51TzQEAAAA&_nc_gid=A99q-wVU3XJwfEIvX2Z_YXD&oh=01_Q5AaIKFEIev22sZBLVO5Nj5ISXkz4UyWb55RvkPjqe3PVqhh&oe=678742ED',
              ],
            },
          },
          {
            type: 'BODY',
            text: '*{{1}}*\nPrice - ₹{{2}}\n_Get instant quote!_ 🛒',
            example: {
              body_text: [['3 Ton Split A/c', '25,000']],
            },
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'QUICK_REPLY',
                text: 'Order now',
              },
              {
                type: 'URL',
                text: 'View Catalogue',
                url: 'https://app.zono.money/{{1}}',
                example: ['https://app.zono.money/invite'],
              },
            ],
          },
        ],
      },
      {
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            example: {
              header_handle: [
                'https://scontent.whatsapp.net/v/t61.29466-34/457676356_929558682434500_3919827019006301586_n.jpg?ccb=1-7&_nc_sid=a80384&_nc_ohc=jMwqgMIZtYYQ7kNvgEcLVbi&_nc_zt=3&_nc_ht=scontent.whatsapp.net&edm=AH51TzQEAAAA&_nc_gid=A99q-wVU3XJwfEIvX2Z_YXD&oh=01_Q5AaIG4soNrpUrmPmgWRJ6-4gi9uMqUY2G8utnUXDHTr7U0f&oe=67875211',
              ],
            },
          },
          {
            type: 'BODY',
            text: '*{{1}}*\nPrice - ₹{{2}}\n_Get instant quote!_ 🛒',
            example: {
              body_text: [['3 Ton Split A/c', '25,000']],
            },
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'QUICK_REPLY',
                text: 'Order now',
              },
              {
                type: 'URL',
                text: 'View Catalogue',
                url: 'https://app.zono.money/{{1}}',
                example: ['https://app.zono.money/invite'],
              },
            ],
          },
        ],
      },
      {
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            example: {
              header_handle: [
                'https://scontent.whatsapp.net/v/t61.29466-34/455254041_1080672060449965_7201363645298283031_n.jpg?ccb=1-7&_nc_sid=a80384&_nc_ohc=McdflM60gfUQ7kNvgEM2mBT&_nc_zt=3&_nc_ht=scontent.whatsapp.net&edm=AH51TzQEAAAA&_nc_gid=A99q-wVU3XJwfEIvX2Z_YXD&oh=01_Q5AaIIvme7t-zoYgWVjL7NOeAHX_cEYT_qUfjwjzC81CkqeN&oe=6787473D',
              ],
            },
          },
          {
            type: 'BODY',
            text: '*{{1}}*\nPrice - ₹{{2}}\n_Get instant quote!_ 🛒',
            example: {
              body_text: [['3 Ton Split A/c', '25,000']],
            },
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'QUICK_REPLY',
                text: 'Order now',
              },
              {
                type: 'URL',
                text: 'View Catalogue',
                url: 'https://app.zono.money/{{1}}',
                example: ['https://app.zono.money/invite'],
              },
            ],
          },
        ],
      },
    ],
  },
];

const TEMPLATE_WIDTH = 175;
export const SelectTemplateScreen = () => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getTemplatesAPI, templatesResponse] =
    useGetWhatsappTemplatesMutation();
  const onGoBack = () => {
    navigation.goBack();
  };

  React.useEffect(() => {
    getTemplatesAPI({ sellerWorkspaceId: workspaceId, name: 'campaign' });
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        {
          backgroundColor: colors['lightTheme'].cloudedPearl,
          marginBottom: 80,
        },
      ]}
    >
      <TopHeader headerText="Select Template" onGoBack={onGoBack} />
      <FlashList
        data={templatesResponse.data}
        numColumns={2}
        contentContainerStyle={{
          paddingHorizontal: 8,
        }}
        renderItem={({ item }) => <TemplateView template={item} />}
      />
    </View>
  );
};

interface TemplateViewProps {
  template: WhatsappTemplateData;
}

const TemplateView: React.FC<TemplateViewProps> = ({ template }) => {
  const bodyPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.body
  );

  const carouselPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.carousel
  );

  const headerPart = template.components.find(
    (item) => item.type === TemplateComponentTypeEnum.header
  );
  return (
    <View
      style={[
        globalStyles.gap12,
        globalStyles.borderRd8,
        globalStyles.mV12,
        globalStyles.pV12,
        {
          backgroundColor: colors['lightTheme'].white,
          width: TEMPLATE_WIDTH,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          globalStyles.pH6,
          {
            color: colors['lightTheme'].black,
          },
        ]}
      >
        Default Template
      </Text>
      {!!headerPart && <HeaderSection header={headerPart} />}
      {!!bodyPart && (
        <View>
          <MessageBody text={bodyPart.text} />
        </View>
      )}
      {!!carouselPart?.cards?.length && (
        <CarouselSection cards={carouselPart.cards} />
      )}
    </View>
  );
};
