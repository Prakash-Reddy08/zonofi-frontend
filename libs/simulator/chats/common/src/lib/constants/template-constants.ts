import { TemplateComponents, TemplateKeys } from '@zonofi/simulator-common';
import { TemplateButtonKeys } from '../types';

export const TemplateComponentsMap: Record<TemplateKeys, TemplateComponents> = {
  payment_received: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: "🏠 {{6}}\n--------------------------------------------\nThanks for making the payment! We'll confirm the receipt shortly\n \nYour Payment Details:\n \n🗓️Date: {{1}}\n💲Amount Received: {{2}}\n🏛️Bank Transaction Id: {{3}}\n🆔UPI ID: {{4}}\n🔁UPI Transaction Id: {{5}}\n\nTeam {{6}}",
      type: 'BODY',
    },
  ],
  invoice: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      type: 'BODY',
      text: '🏠 {{6}}\n-------------------------------------------------\n💵 Invoice Details*\n\nA new invoice is created!\n\n🛍️ Order Id: *{{1}}*\n📄 Invoice No. : *{{2}}*\n💸 Total Invoiced Value: *{{3}}*\n🗓️ Invoice Date: *{{4}}*\n⏰ Due Date: *{{5}}*\n\nTeam {{6}}',
    },
  ],
  order_confirmed_seller: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      type: 'BODY',
      text: '🏠 {{5}}\n----------------------------------------\n*✅ Final Order Estimate*\n \nYour order is confirmed!\n \n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
    },
  ],
  order_submitted: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      type: 'BODY',
      text: '🏠 {{5}}\n----------------------------------------\n*📋Order Estimate*\n\nThanks for your confirmation! Your order estimate is\n\n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
    },
  ],
  order_modified: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: '🏠 {{4}}\n----------------------------------------\n📋 Modified Order Estimate\n \nYour order has been modified, Here is the updated estimate.\n \n📦 Total SKUs: *{{1}}*\n💰 Total Order Value: {{2}}\n💳 Net Order Value: *{{3}}*\n\nTeam {{4}}',
      type: 'BODY',
    },
  ],
  new_order_created: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: '🏠 {{5}}\n-------------------------------------------------\n🛒 *New Order Created 🎉*\n\nYour order is ready for submission. Please review and submit\n\n*Your Requirement is*\n{{1}}\n{{2}}\n📦 Total SKUs: {{3}}\n{{4}}\n\nTeam {{5}}',
      type: 'BODY',
    },
  ],
  payment_request_with_invoices: [
    {
      type: 'HEADER',
      format: 'IMAGE',
      text: 'Payment Request',
    },
    {
      type: 'BODY',
      text: '🏠 {{5}}\n-------------------------------------------------\n*💳 Payment Request:*\n\nYour Company, *{{1}}*, has an outstanding amount *{{2}}*\n\n🆔 Invoice Number: *{{3}}*\n🗓️ Invoice Date: *{{4}}*\n💲 Amount Pending: *{{2}}*\n\nPlease make the required payment as soon as possible. We appreciate your business with us 😊.',
    },
  ],
  payment_request_with_amount: [
    { type: 'HEADER', format: 'IMAGE', text: 'Payment Request' },
    {
      type: 'BODY',
      text: '🏠 {{3}}\n-------------------------------------------------\n*💳 Payment Request:*\n\nYour Company, *{{1}}*, has an outstanding amount *{{2}}*\n\nPlease make the required payment as soon as possible. We appreciate your business with us 😊.',
    },
  ],
  payment_confirmation: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: "🏠 {{6}}\n---------------------------------------------------\nYour payment has been received and confirmed! We'll update your ledger accordingly.\n \n*Payment Details Confirmed*\n \n🗓️Date: {{1}}\n💲Amount Received: {{2}}\n🏛️Bank Transaction Id: {{3}}\n🆔UPI ID: {{4}}\n🔁UPI Transaction Id: {{5}}\n\nTeam {{6}}",
      type: 'BODY',
    },
  ],
  invoice_list: [
    { type: 'HEADER', text: `Sent {{1}} Invoices` },
    { type: 'BODY', text: '🧾Invoices: \n\n {{1}}' },
  ],
  campaign: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: '🏠 *{{1}}*\n--------------------------------------------\n*{{2}}*\n\nAmazing Offer on *{{3}}*\n\n🔥 *Hurry up !!! Get your exclusive quote today.*\n\nTeam\n*{{1}}*',
      type: 'BODY',
    },
  ],
  dispatch: [
    {
      text: '🏠 *{{1}}*\n------------------------------\n📄 *Dispatch*\n\nPlease find the dispatch information below. If you have any questions, feel free to reach out to us.\n\n📅 Dispatch Date: *{{2}}*\n📄 Dispatch Document: *{{3}}*\n🚚 Transporter: *{{4}}*\n🚗 Vehicle Number: *{{5}}*\n📜 Delivery Terms: *{{6}}*\n\nTeam, \n*{{1}}*',
      type: 'BODY',
    },
  ],
  media: [],
  'survey-form': [],
  unknown: [{ type: 'BODY', text: 'This message cannot be displayed' }],
};

export const TemplateTypeButtonsMap: Record<
  TemplateKeys,
  TemplateButtonKeys[]
> = {
  'survey-form': ['view_survey_response'],
  invoice: ['view_order', 'view_invoice', 'download_invoice'],
  order_confirmed_seller: ['upload_invoice', 'view_order'],
  order_submitted: ['view_order'],
  order_modified: ['view_order'],
  new_order_created: ['view_order'],
  payment_request_with_invoices: ['review_invoice'],
  payment_request_with_amount: [],
  payment_confirmation: [],
  invoice_list: [],
  payment_received: ['accept_payment', 'reject_payment'],
  unknown: [],
  campaign: ['view_campaign', 'create_order'],
  media: [],
  dispatch: ['view_dispatch'],
};
