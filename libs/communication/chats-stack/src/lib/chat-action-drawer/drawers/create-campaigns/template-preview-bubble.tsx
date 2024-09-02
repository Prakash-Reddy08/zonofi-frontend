import { MessageTemplate } from '@zonofi/chats-web';
import { MessageEnvelope, MessageType } from '@zonofi/common';
import * as React from 'react';
import { PriceListItemForPayload } from '../send-prices-drawer/chat-action-send-prices-drawer-new';
import {
  getCurrentChannel,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export interface ITemplatePreviewBubbleProps {
  notes: string;
  expiryDate: any;
  selectedPriceListItem: PriceListItemForPayload[];
}

function toTitleCase(str) {
  if (typeof str === 'string') {
    return str.replace(/\w\S*/g, function (txt) {
      return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
  }
  return null;
}

export function TemplatePreviewBubble(props: ITemplatePreviewBubbleProps) {
  const { notes, expiryDate, selectedPriceListItem } = props;
  const worpaceSpaceName = useAppSelector(getWorkspace)?.spaceName;
  const envelope: MessageEnvelope = {
    channel: 'ad40f58e-851f-4d73-9fe5-5380210ef037',
    timetoken: '17252600330880140',
    message: {
      medium: 'exotel',
      type: MessageType?.PRICE_LIST,
      source: 'system',
      buyerDetails: {
        id: '912493e1-a05f-4ef9-a8c5-a70c1e02d62c',
        spaceName: 'Infinity',
      },
      sId: '4b921432-b027-4dc2-a9b7-493d232e2f63',
      cAt: '17252600313300000',
      chnType: 'C',
      text: 'send PriceList Request',
      user: {
        city: null,
        contentType: '',
        firstName: 'Infinity',
        userType: null,
        mobile: '0919666229669',
        lastName: null,
        id: '30103de1-e56d-4163-b9bd-a59f36dc9483',
        phone: '0919666229669',
        address: null,
        subtitle: null,
        profilePic: null,
        email: 'infinity0107@yopmail.com',
      },
      template: {
        send_price_list_zono_digital_qa: {
          params: [
            {
              type: 'body',
              parameters: [
                {
                  text: 'SKIMMED DAHI POLY 145 GM',
                  type: 'text',
                },
                {
                  text: 'SWEET DAHI CUP 80 GM',
                  type: 'text',
                },
                {
                  text: 'DAHI POUCH 260 GM',
                  type: 'text',
                },
                {
                  text: 'it last',
                  type: 'text',
                },
                {
                  text: 'Tap the button below to view prices and book order',
                  type: 'text',
                },
              ],
            },
            {
              index: '0',
              type: 'button',
              sub_type: 'url',
              parameters: [
                {
                  type: 'payload',
                  payload:
                    'a663d63b-1ad0-456e-89a4-2226d0b77b25?target=price-list&pricelistId=4a41af34-5a65-4e55-87d5-ab6f4badfc26&token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMzAxMDNkZTEtZTU2ZC00MTYzLWI5YmQtYTU5ZjM2ZGM5NDgzIiwid29ya3NwYWNlSWQiOiI5MTI0OTNlMS1hMDVmLTRlZjktYThjNS1hNzBjMWUwMmQ2MmMiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTcyNDMyNTM4MywiZXhwIjoxNzI2NzQ0NTgzfQ.07u6xRdQpxG15ohNCaqs3_-WAD3NaHVmvj2-hoT8gm4',
                },
              ],
            },
          ],
          components: [
            {
              text: `🏠 ${worpaceSpaceName}\n------------------------------\n📋*Price List*\n\nCheck out our latest price list available now!🎯\n\n1. ${
                toTitleCase(selectedPriceListItem?.[0]?.name) || ''
              }\n2. ${
                toTitleCase(selectedPriceListItem?.[1]?.name) || ''
              }\n3. ${
                toTitleCase(selectedPriceListItem?.[2]?.name) || ''
              }\n\n⏳ Hurry, these prices are only valid until *${
                expiryDate ? expiryDate?.format('DD-MM-YYYY') : 'it last'
              }*. \n------------------------------\n📌 *Instructions*📌\n${notes}`,
              type: 'BODY',
              example: {
                body_text: [
                  [
                    'Milk',
                    'Curd',
                    'Paneer',
                    'it last',
                    'Tap the button below to view prices and book order',
                    'seller Name',
                  ],
                ],
              },
            },
            {
              buttons: [
                {
                  url: 'https://stage.app.zono.money/{{1}}',
                  text: 'Book Order',
                  type: 'URL',
                  example: [
                    'https://stage.app.zono.money/invite/sendpricelist',
                  ],
                },
              ],
              type: 'BUTTONS',
            },
          ],
        },
      },
      _v: 2,
      sellerDetails: {
        id: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
        spaceName: 'Sridhar Inc.',
      },
      _id: '36e5bec9-c45f-45ee-af2f-8c0d54469132',
      data: {
        startDate: '2024-09-02',
        endDate: null,
        inviteId: 'a663d63b-1ad0-456e-89a4-2226d0b77b25',
        isGlobal: false,
        globalPriceListId: null,
        exclusivePriceListId: '4a41af34-5a65-4e55-87d5-ab6f4badfc26',
        instructions: '',
        priceListItems: [
          {
            sku: 'NIF032',
            productVariantId: 39045,
            pts: 95,
            ptr: 95,
            name: 'SKIMMED DAHI POLY 145 GM',
          },
          {
            sku: 'NIF030',
            productVariantId: 39044,
            pts: 50,
            ptr: 50,
            name: 'SWEET DAHI CUP 80 GM',
          },
          {
            sku: 'NIF027',
            productVariantId: 39043,
            pts: 120,
            ptr: 120,
            name: 'DAHI POUCH 260 GM',
          },
        ],
        cfaIds: ['1d963bc1-c14e-4aca-8384-143d189e886c'],
        priceListId: '4a41af34-5a65-4e55-87d5-ab6f4badfc26',
      },
    },
    messageType: undefined,
    uuid: '4b921432-b027-4dc2-a9b7-493d232e2f63',
    actions: {},
  };
  return (
    <div style={{}}>
      <MessageTemplate
        customStyles={{
          boxShadow: 'rgba(11, 20, 26, 0.13) 0px 1px 0.5px',
          padding: '4px',
          maxWidth: '250px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          background: 'rgb(219, 233, 255)',
          alignItems: 'flex-end',
          marginLeft: '4px',
          marginBottom: '8px',
          marginTop: '100%',
        }}
        ref={null}
        envelope={envelope}
        scrollToItem={() => {}}
      />
    </div>
  );
}
