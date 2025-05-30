import { GetScheme } from '@zonofi/seller-rtk-store';
import { Avatar, SHARED_PNGS } from '@zonofi/shared';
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
            <span className="each-scheme-cfa-customer-details-extra-code">
              Code: {item?.cfaCode || item?.customerCode}
            </span>
            {type !== 'cfa' && (
              <span className="each-scheme-cfa-customer-details-extra-code">
                . {item?.mobileNo}
              </span>
            )}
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

  const renderHeaderRight = () => {
    switch (schemeDetails?.schemeappliedStatus as string) {
      case 'AllCfa':
        return <span>All CFA's</span>;
      case 'AllCustomers':
        return <span>All Customers</span>;
      case 'SelectedCfa':
        return <span>{schemeDetails?.cfaDetails?.length} CFA's</span>;
      case 'SelectedCustomers':
        return <span>{schemeDetails?.customersRes?.length} Customers</span>;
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
