import './view-selected-products-screen.scss';
import { useNavigate } from 'react-router-dom';
import {
  SELLER_WEBAPP_SHARE_ROUTES,
  ViewSelectedShare,
} from '@zonofi/seller-hub';
import { SVGS } from '@zonofi/seller-hub';
import {
  dispatch,
  getSelectedProducts,
  updateSelectedProducts,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';

export const ViewSelectedProductsScreen = () => {
  const navigate = useNavigate();
  const selectedProducts = useAppSelector(getSelectedProducts);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'View Selected',
          leftIcon: {
            onPress: () => {
              dispatch(updateSelectedProducts([]));
              navigate(-1);
            },
          },
        }}
      >
        <div className="view-selected-share-pdf-header">
          <div className="view-selected-share-pdf-header-content">
            <img src={SVGS.PdfIcon} alt="pdf-icon" width={24} height={24} />
            <span className="view-selected-share-pdf-header-content-text font-bold">
              Share as PDF
            </span>
          </div>
        </div>
        <ViewSelectedShare />
      </ScreenWrapper>
      {selectedProducts.length > 0 && (
        <div className="view-selected-share-footer">
          <div
            className="view-selected-share-footer-btn"
            onClick={() => {
              navigate(SELLER_WEBAPP_SHARE_ROUTES.SELECT_SHARE_TEMPLATE);
            }}
          >
            <span className="view-selected-share-footer-btn-text font-semibold">
              Select Template
            </span>
          </div>
        </div>
      )}
    </>
  );
};
