import { useNavigate, useParams } from 'react-router-dom';
import { SVGS } from '../../../assets';
import { FIELD_OPS_ROUTES } from '@zonofi/seller-hub';
import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';

export const useCustomerProfileScreen = () => {
  const navigate = useNavigate();
  const { customerId } = useParams();

  console.log('test: customerId: ', customerId);

  const customerData = useAppSelector(getExtraDetails);

  const modules: {
    moduleName: string;
    icon: string;
    onClick: () => void;
  }[] = [
    {
      moduleName: 'Products',
      icon: SVGS.ProductsIcon,
      onClick: () => {
        navigate(
          FIELD_OPS_ROUTES.PRODUCTS_LIST?.replace(':customerId', customerId)
        );
      },
    },
    {
      moduleName: 'Orders',
      icon: SVGS.OrdersIcon,
      onClick: () => {},
    },
    {
      moduleName: 'Payments',
      icon: SVGS.ProductsIcon,
      onClick: () => {},
    },
    {
      moduleName: 'Invoices',
      icon: SVGS.OrdersIcon,
      onClick: () => {},
    },
    {
      moduleName: 'Ledger',
      icon: SVGS.ProductsIcon,
      onClick: () => {},
    },
    {
      moduleName: 'Check-in List',
      icon: SVGS.OrdersIcon,
      onClick: () => {},
    },
  ];

  const onBack = () => navigate(-1);

  return {
    address: 'Nagole, Hyderabad',
    creditLimit: 0,
    customerName: customerData?.customerName || '',
    lastCheckin: 'Last Check-in by Arjun Rampal on 24/10/25',
    latestInvoice: {
      date: '24/10/25',
      invoicedBy: 'N. Ravi Teja',
      invoiceName: 'INV8384000',
      invoiceValue: 2000000,
    },
    mobileNumber: `+${customerData?.mobile}` || '',
    modules,
    outStandingAmount: 2600000,
    onBack,
  };
};
