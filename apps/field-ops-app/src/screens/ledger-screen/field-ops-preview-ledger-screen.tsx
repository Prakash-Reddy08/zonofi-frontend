import { useLocation, useNavigate } from 'react-router-dom';
import { BaseLayout } from '../layout';
import { ReactComponent as CrossIcon } from '@zonofi/svg-icons/cross-icon.svg';
import {
  PdfPreviewScreenContent,
  useUrlDateRange,
  getTextFromRange,
} from '@zonofi/seller-hub';

export const FieldOpsPreviewLedgerScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = location;

  const { pdfUrl } = state;

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  return (
    <BaseLayout
      headerProps={{
        title: 'Ledger Details',
        subtitle: appliedDateRange ? getTextFromRange(appliedDateRange) : '',
        leftIcon: {
          icon: <CrossIcon color="#ffffff" />,
          onPress: () => {
            navigate(-1);
          },
        },
        layout: {
          usingBaseLayout: false,
        },
      }}
      screenProps={{
        disableScroll: true,
      }}
    >
      <PdfPreviewScreenContent pdfUrl={pdfUrl} key={pdfUrl ?? ''} />
    </BaseLayout>
  );
};
