import { GetScheme } from '@zonofi/seller-rtk-store';
import { Avatar, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface schemeDetailsApplied {
  schemeDetails: GetScheme | undefined;
}

export const SchemeDetailsApplied: React.FC<schemeDetailsApplied> = ({
  schemeDetails,
}) => {
  const getAllDetails = (img: string, text: string, number: number) => {
    return (
      <div className="scheme-details-all-cfa-consumer">
        <img src={img} alt="imageText" width={40} height={40} />
        <span className="scheme-details-all-cfa-consumer-text">
          {text} ({number})
        </span>
      </div>
    );
  };

  const getEachDetails = (type: string, listCfa: any) => {
    return listCfa?.map((item, index) => (
      <div className="each-scheme-cfa-customer-details" key={index}>
        <div className="each-scheme-cfa-customer-details-avatar">
          <Avatar
            title={(item?.supplierName || item?.companyName) ?? 'NA'}
            cfa={true}
            size={25}
          />
        </div>
        <div className="each-scheme-cfa-customer-details-list">
          <span className="each-scheme-cfa-customer-details-list-name">
            {item?.supplierName || item?.companyName}
          </span>
          <div className="each-scheme-cfa-customer-details-extra">
            <span className="each-scheme-cfa-customer-details-extra-pair">
              <span className="each-scheme-cfa-customer-details-extra-code">
                Code: {item?.cfaCode || item?.customerCode}
              </span>

              {type !== 'cfa' && (
                <span style={{ gap: 2 }}>
                  <span className="each-scheme-cfa-customer-details-extra-code">
                    {' '}
                    •{' '}
                  </span>
                  <span className="each-scheme-cfa-customer-details-extra-code">
                    {item?.mobileNo}
                  </span>
                </span>
              )}
            </span>
          </div>
        </div>
      </div>
    ));
  };

  const renderContent = () => {
    switch (schemeDetails?.schemeappliedStatus as string) {
      case 'AllCfa':
        return getAllDetails(SHARED_PNGS?.locationPng, 'All CFAs', 200);
      case 'AllCustomers':
        return getAllDetails(SHARED_PNGS?.customersPng, 'All Customers', 200);
      case 'SelectedCfa':
        return getEachDetails('cfa', schemeDetails?.cfaDetails);
      case 'SelectedCustomers':
        return getEachDetails('customers', schemeDetails?.customersRes);
      default:
        return;
    }
  };

  const renderHeaderRightContainer = (
    img: string,
    text: string,
    length: number = 0
  ) => {
    return (
      <span className="scheme-details-header-image-container">
        <span>
          <img src={img} alt="allcfa" />
        </span>
        <span className="scheme-details-header-image-container-text">
          {length > 0 && length} {text}
        </span>
      </span>
    );
  };

  const renderHeaderRight = () => {
    const selectedCfaLength = schemeDetails?.cfaDetails?.length;
    const selectedCustomerLength = schemeDetails?.customersRes?.length;
    switch (schemeDetails?.schemeappliedStatus as string) {
      case 'AllCfa':
        return renderHeaderRightContainer(SHARED_SVGS?.AllCfa, "All CFA's");
      case 'AllCustomers':
        return renderHeaderRightContainer(
          SHARED_SVGS?.AllCustomers,
          'All Customers'
        );
      case 'SelectedCfa':
        return renderHeaderRightContainer(
          SHARED_SVGS?.AllCfa,
          "CFA's",
          selectedCfaLength
        );

      case 'SelectedCustomers':
        return renderHeaderRightContainer(
          SHARED_SVGS?.AllCustomers,
          'Customers',
          selectedCustomerLength
        );
      default:
        return;
    }
  };
  return (
    <div className="scheme-details-container">
      <div className="scheme-details-container-header">
        <span className="scheme-details-container-title">
          Scheme Audience to
        </span>
        <span className="scheme-details-container-text">
          {renderHeaderRight()}
        </span>
      </div>
      <div>{renderContent()}</div>
    </div>
  );
};
