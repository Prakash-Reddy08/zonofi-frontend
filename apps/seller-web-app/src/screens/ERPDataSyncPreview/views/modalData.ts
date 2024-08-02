import { Z_SVGS } from '@zonofi/seller-design-system';

export const confirmModalDataCustomer = [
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

export const confirmModalDataProduct = [
  {
    key: 'found',
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: 'X Existing product(s) Found',
    text2: 'No changes will be made',
  },
  {
    key: 'new',
    img: Z_SVGS.NewProduct,
    bgColor: '#DEF8ED',
    text1: 'X New product(s) created',
    text2: 'New product(s) record will be created',
  },
  {
    key: 'partial',
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: 'X product(s) Partial Data found ',
    text2: 'Product data will be updated as per the file data',
  },
  {
    key: 'notFound',
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: 'X product(s) data not found',
    text2: 'These product records will not be created.',
  },
];
