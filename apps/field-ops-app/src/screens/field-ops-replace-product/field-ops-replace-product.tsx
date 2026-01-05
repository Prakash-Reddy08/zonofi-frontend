import { ReplaceProductScreenContent } from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';

export const DaybookScreenReplaceProducts: React.FC = () => {
  return (
    <ScreenWrapper
      headerProps={{
        title: 'Replace Product',
      }}
    >
      <ReplaceProductScreenContent />
    </ScreenWrapper>
  );
};
