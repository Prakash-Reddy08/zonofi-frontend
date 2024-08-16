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
    key: 'update',
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: 'X Similar Customer(s) Data Found',
    text2: 'Customer record will be updated',
  },
  {
    key: 'new',
    img: Z_SVGS.NewCustomer,
    bgColor: '#E8D8FF',
    text1: 'X New Customer(s)',
    text2: 'New customer record will be created',
  },
  {
    key: 'partial',
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: 'X Customer(s) Partial Data Found ',
    text2: 'Customer data will be updated as per the file data',
  },
  {
    key: 'notFound',
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: 'X Customer(s) Data Not Found',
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
    key: 'update',
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: 'X Similar Product(s) Data Found',
    text2: 'Product record will be updated',
  },
  {
    key: 'new',
    img: Z_SVGS.NewProduct,
    bgColor: '#E8D8FF',
    text1: 'X New Product(s) created',
    text2: 'New product(s) record will be created',
  },
  {
    key: 'partial',
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: 'X Product(s) Partial Data found ',
    text2: 'Product data will be updated as per the file data',
  },
  {
    key: 'notFound',
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: 'X Product(s) data not found',
    text2: 'These product records will not be created.',
  },
];
