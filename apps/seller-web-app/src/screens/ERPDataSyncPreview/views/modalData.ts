import { Z_SVGS } from '@zonofi/seller-design-system';

export const confirmModalData = [
  {
    key: 'found',
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: 'X Existing Customer(s) Found',
    text2: 'No changes will be made',
  },
  {
    key: 'new',
    img: Z_SVGS.NewCustomer,
    bgColor: '#E8D8FF',
    text1: 'X New customer(s)',
    text2: 'New customer record will be created',
  },
  {
    key: 'partial',
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: 'X Customer(s) Partial Data found ',
    text2: 'Customer data will be updated as per the file data',
  },
  {
    key: 'notFound',
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: 'X Customer(s) data not found',
    text2: 'These customer records will not be created.',
  },
];

export const confirmModalDummyDataProducts = [
  {
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: '1 Existing product Found',
    text2: 'No changes will be made',
  },
  {
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: '1 New product created',
    text2: 'New product record will be created',
  },
  {
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: '1 product Partial Data found ',
    text2: 'Product data will be updated as per the file data',
  },
  {
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: '1 product data not found',
    text2: 'These product records will not be created.',
  },
];
