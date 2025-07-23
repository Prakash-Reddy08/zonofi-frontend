//@ts-nocheck
import { groupMessagesByDay } from '@zonofi/chats-common';
import { MessageEnvelope, MessageType } from '@zonofi/common';
import { getChannelMessages, useAppSelector } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useMemo } from 'react';

export const useWhatsappChatSimulator = () => {
  const channelId = '38c9a812-2087-4306-8f0b-abd04a462648';
  const messages = useAppSelector(
    getChannelMessages(channelId)
  ) as MessageEnvelope[];

  const groupedMessages: (string | MessageEnvelope)[] = useMemo(() => {
    const gMsgs = groupMessagesByDay(messages);
    const msgs: (string | MessageEnvelope)[] = Object.entries(gMsgs)
      .filter(([_, msgList]) =>
        msgList.some(({ actions }) =>
          isEmpty(Object.keys(actions?.['deleted'] || {}))
        )
      )
      .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
        const temp = v.filter(
          (item) => item.message.type !== MessageType.CHANNEL_UPDATE
        );
        if (temp.length > 0) {
          acc.push(...v);
          acc.push(k);
        }
        return acc;
      }, []);
    return msgs;
  }, [messages]);

  useEffect(() => {
    console.log('test: groupedMessages: ', groupedMessages);
  }, [groupedMessages]);

  return {
    groupedMessages: DUMMY_MESSAGES,
  };
};

const DUMMY_MESSAGES: (string | MessageEnvelope)[] = [
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531866589769916',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'interactive',
      sId: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
      rFor: '',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSMDNEOThGREY5RDIxRkU4QjRDAA==',
      cAt: '17531866576630000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'system',
      sellerDetails: {
        id: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
        spaceName: 'Kalavathi Traders',
        isoLanguageCode: 'en',
      },
      buyerDetails: {
        spaceName: 'Infinity',
      },
      template: {
        body: {
          text: 'Please select a document tag from the below options. Tap on "Next" to see more tags.',
        },
        type: 'list',
        action: {
          button: 'Select Tag',
          sections: [
            {
              rows: [
                {
                  id: 'row_0',
                  title: 'JSON',
                  description: '',
                },
                {
                  id: 'row_2',
                  title: 'Official',
                  description: '',
                },
                {
                  id: 'row_3',
                  title: 'Invoices',
                  description: '',
                },
                {
                  id: 'row_4',
                  title: 'Catalogue',
                  description: '',
                },
                {
                  id: 'row_5',
                  title: 'User Guide',
                  description: '',
                },
                {
                  id: 'row_6',
                  title: 'Price List',
                  description: '',
                },
                {
                  id: 'row_7',
                  title: 'Broucher',
                  description: '',
                },
                {
                  id: 'row_8',
                  title: 'Private',
                  description: '',
                },
                {
                  id: 'row_9',
                  title: 'Next',
                  description: '',
                },
              ],
              title: '',
            },
          ],
        },
        footer: {
          text: '',
        },
      },
      medium: 'exotel',
      intent: 'welcome',
    },
    messageType: null,
    uuid: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
    actions: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531866643439742',
          },
        ],
        MESSAGE_DELIVERED: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531866778476224',
          },
        ],
      },
    },
    data: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531866643439742',
          },
        ],
        MESSAGE_DELIVERED: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531866778476224',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531866568363451',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'text',
      text: 'Next',
      sId: 'c461b0de-94fb-4417-bc58-1b03614de77a',
      rFor: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSQzY5QzQ4MEFCMTQ4RTE2Q0JBAA==',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAEhggNzExQTg0OUM0NUIxNjdGNjg1RTdERjg5RDREMDNDRjMA',
      cAt: '17531866567770000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'whatsapp',
      intent: 'welcome',
    },
    messageType: null,
    uuid: 'c461b0de-94fb-4417-bc58-1b03614de77a',
    actions: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531866582997208',
          },
        ],
      },
    },
    data: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531866582997208',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851400301011',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'interactive',
      sId: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
      rFor: '',
      _id: 'd61ab49c-6f8d-495e-99d4-b7657b8d0fcb',
      cAt: '17531851394650000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'system',
      sellerDetails: {
        id: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
        spaceName: 'Kalavathi Traders',
        isoLanguageCode: 'en',
      },
      buyerDetails: {
        spaceName: 'Infinity',
      },
      template: {
        body: {
          text: "Here's your catalog.",
        },
        type: 'cta_url',
        action: {
          name: 'cta_url',
          parameters: {
            url: '',
            display_text: 'Download Catalog',
          },
        },
        footer: {
          text: '',
        },
      },
      medium: 'exotel',
      intent: 'welcome',
    },
    messageType: null,
    uuid: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851379927991',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'text',
      text: 'Wholesale Catalogue',
      sId: 'c461b0de-94fb-4417-bc58-1b03614de77a',
      rFor: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSM0FBRjE2NTU5MkNBMDJFNjQwAA==',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAEhggMUREMzEwQTgyNDgxQzAyMDE1Rjg5MzE3NEFDNTRFODYA',
      cAt: '17531851379350000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'whatsapp',
      intent: 'welcome',
    },
    messageType: null,
    uuid: 'c461b0de-94fb-4417-bc58-1b03614de77a',
    actions: {
      tags: {
        '{"tag":"business","sub_tag":"product_enquiry"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851393954138',
          },
        ],
      },
    },
    data: {
      tags: {
        '{"tag":"business","sub_tag":"product_enquiry"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851393954138',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851294880400',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'interactive',
      sId: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
      rFor: '',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSM0FBRjE2NTU5MkNBMDJFNjQwAA==',
      cAt: '17531851284900000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'system',
      sellerDetails: {
        id: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
        spaceName: 'Kalavathi Traders',
        isoLanguageCode: 'en',
      },
      buyerDetails: {
        spaceName: 'Infinity',
      },
      template: {
        body: {
          text: 'Please select a document tag from the below options. Tap on "Next" to see more tags.',
        },
        type: 'list',
        action: {
          button: 'Select Tag',
          sections: [
            {
              rows: [
                {
                  id: 'row_0',
                  title: 'Index',
                  description: '',
                },
                {
                  id: 'row_2',
                  title: 'Public Catalogue',
                  description: '',
                },
                {
                  id: 'row_3',
                  title: 'Wholesale Catalogue',
                  description: '',
                },
                {
                  id: 'row_4',
                  title: 'Retail Price List',
                  description: '',
                },
                {
                  id: 'row_5',
                  title: 'Dealer Price List',
                  description: '',
                },
                {
                  id: 'row_6',
                  title: 'B2B Price List',
                  description: '',
                },
                {
                  id: 'row_7',
                  title: '-',
                  description: '',
                },
                {
                  id: 'row_8',
                  title: '-',
                  description: '',
                },
                {
                  id: 'row_9',
                  title: '-',
                  description: '',
                },
              ],
              title: '',
            },
          ],
        },
        footer: {
          text: '',
        },
      },
      medium: 'exotel',
      intent: 'welcome',
    },
    messageType: null,
    uuid: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
    actions: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851354464554',
          },
        ],
        MESSAGE_SEEN: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851355281194',
          },
        ],
      },
    },
    data: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851354464554',
          },
        ],
        MESSAGE_SEEN: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851355281194',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851275882305',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'text',
      text: 'Next',
      sId: 'c461b0de-94fb-4417-bc58-1b03614de77a',
      rFor: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSQTg3MjcwQjlBODI5Mjg3QTVCAA==',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAEhggRkVEMjM3RDBGRTk5ODZFMzMwMkEyMTU0NDMwREY3RTMA',
      cAt: '17531851275290000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'whatsapp',
      intent: 'welcome',
    },
    messageType: null,
    uuid: 'c461b0de-94fb-4417-bc58-1b03614de77a',
    actions: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851288174332',
          },
        ],
      },
    },
    data: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851288174332',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851158819324',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'interactive',
      sId: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
      rFor: '',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSQTg3MjcwQjlBODI5Mjg3QTVCAA==',
      cAt: '17531851143850000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'system',
      sellerDetails: {
        id: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
        spaceName: 'Kalavathi Traders',
        isoLanguageCode: 'en',
      },
      buyerDetails: {
        spaceName: 'Infinity',
      },
      template: {
        body: {
          text: 'Please select a document tag from the below options. Tap on "Next" to see more tags.',
        },
        type: 'list',
        action: {
          button: 'Select Tag',
          sections: [
            {
              rows: [
                {
                  id: 'row_0',
                  title: 'JSON',
                  description: '',
                },
                {
                  id: 'row_2',
                  title: 'Official',
                  description: '',
                },
                {
                  id: 'row_3',
                  title: 'Invoices',
                  description: '',
                },
                {
                  id: 'row_4',
                  title: 'Catalogue',
                  description: '',
                },
                {
                  id: 'row_5',
                  title: 'User Guide',
                  description: '',
                },
                {
                  id: 'row_6',
                  title: 'Price List',
                  description: '',
                },
                {
                  id: 'row_7',
                  title: 'Broucher',
                  description: '',
                },
                {
                  id: 'row_8',
                  title: 'Private',
                  description: '',
                },
                {
                  id: 'row_9',
                  title: 'Next',
                  description: '',
                },
              ],
              title: '',
            },
          ],
        },
        footer: {
          text: '',
        },
      },
      medium: 'exotel',
      intent: 'welcome',
    },
    messageType: null,
    uuid: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
    actions: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851198585882',
          },
        ],
        MESSAGE_SEEN: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851198983350',
          },
        ],
      },
    },
    data: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851198585882',
          },
        ],
        MESSAGE_SEEN: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851198983350',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851134858611',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'text',
      text: 'Next',
      sId: 'c461b0de-94fb-4417-bc58-1b03614de77a',
      rFor: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSQzY5QzQ4MEFCMTQ4RTE2Q0JBAA==',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAEhggNzExQTg0OUM0NUIxNjdGNjg1RTdERjg5RDREMDNDRjMA',
      cAt: '17531851134280000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'whatsapp',
      intent: 'welcome',
    },
    messageType: null,
    uuid: 'c461b0de-94fb-4417-bc58-1b03614de77a',
    actions: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851150413976',
          },
        ],
      },
    },
    data: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851150413976',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851054190138',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'interactive',
      sId: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
      rFor: '',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSQzY5QzQ4MEFCMTQ4RTE2Q0JBAA==',
      cAt: '17531851044820000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'system',
      sellerDetails: {
        id: 'aba9c750-ea37-4a1f-8d25-014b2209b505',
        spaceName: 'Kalavathi Traders',
        isoLanguageCode: 'en',
      },
      buyerDetails: {
        spaceName: 'Infinity',
      },
      template: {
        body: {
          text: 'Please select a document tag from the below options. Tap on "Next" to see more tags.',
        },
        type: 'list',
        action: {
          button: 'Select Tag',
          sections: [
            {
              rows: [
                {
                  id: 'row_0',
                  title: 'Courier Receipt',
                  description: '',
                },
                {
                  id: 'row_2',
                  title: 'Featured',
                  description: '',
                },
                {
                  id: 'row_3',
                  title: 'Gallery',
                  description: '',
                },
                {
                  id: 'row_4',
                  title: 'Promotion',
                  description: '',
                },
                {
                  id: 'row_5',
                  title: 'Transactions',
                  description: '',
                },
                {
                  id: 'row_6',
                  title: 'Documents',
                  description: '',
                },
                {
                  id: 'row_7',
                  title: 'Custom',
                  description: '',
                },
                {
                  id: 'row_8',
                  title: 'Tally',
                  description: '',
                },
                {
                  id: 'row_9',
                  title: 'Next',
                  description: '',
                },
              ],
              title: '',
            },
          ],
        },
        footer: {
          text: '',
        },
      },
      medium: 'exotel',
      intent: 'welcome',
    },
    messageType: null,
    uuid: '1589ceda-81b9-4e3a-8a7c-4eb968d7e53f',
    actions: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851087464344',
          },
        ],
        MESSAGE_SEEN: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851098089984',
          },
        ],
      },
    },
    data: {
      status: {
        MESSAGE_SENT: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851087464344',
          },
        ],
        MESSAGE_SEEN: [
          {
            uuid: '0fb70421-f72d-4963-8d2a-40a1d78d5b49',
            actionTimetoken: '17531851098089984',
          },
        ],
      },
    },
  },
  {
    channel: '38c9a812-2087-4306-8f0b-abd04a462648',
    timetoken: '17531851037618810',
    message: {
      waConfigId: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
      waConfig: {
        id: 'd0e879c3-5779-429c-b0eb-2c16a8cd33a3',
        displayName: 'Zotok',
        whatsappPhoneNo: '919100227721',
        provider: 'redington',
        wabaId: '761036429922325',
      },
      type: 'text',
      text: 'Next',
      sId: 'c461b0de-94fb-4417-bc58-1b03614de77a',
      rFor: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAERgSMkMyMENGNDlGMkQ5QzRDRkM2AA==',
      _id: 'wamid.HBgMOTE3MDc1ODUyNTA3FQIAEhggNjc4Njk1RUQ1MUVGQ0ExQzUwQkFEQTUxQkRFNERCMUQA',
      cAt: '17531851037010000',
      user: {
        fName: 'Infinity2',
      },
      chnType: 'C',
      _v: 2,
      source: 'whatsapp',
      intent: 'welcome',
    },
    messageType: null,
    uuid: 'c461b0de-94fb-4417-bc58-1b03614de77a',
    actions: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851050889004',
          },
        ],
      },
    },
    data: {
      tags: {
        '{"tag":"personal","sub_tag":"null"}': [
          {
            uuid: 'eb0edbc6-e286-436c-a60a-852e01e5a9d9',
            actionTimetoken: '17531851050889004',
          },
        ],
      },
    },
  },
];
