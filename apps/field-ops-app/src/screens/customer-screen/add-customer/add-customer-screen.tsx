import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import { NetworkStatus } from '@zonofi/seller-hub';
import './add-customer-screen.scss';

export const AddCustomerScreen: React.FC = () => {
  const workspace = useAppSelector(getWorkspace);

  return (
    <BaseLayout
      headerProps={{
        title: 'Add New Customer',
        subtitle: `Create Customer • ${workspace?.user?.firstName || '-'}`,
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
      screenProps={{ disableScroll: true }}
    >
      <div></div>
    </BaseLayout>
  );
};
