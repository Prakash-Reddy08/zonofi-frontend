import { Avatar, SHARED_PNGS, } from '@zonofi/shared';
import React from 'react';

export const SchemeDetailsApplied: React.FC<any> = () => {
  const type = 'sdfd';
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
  const listCfa = [
    { name: 'Ramesh', code: '2221', number: '8019456164' },
    { name: 'Suresh', code: '2222', number: '8019456165' },
    { name: 'Mahesh', code: '2223', number: '8019456166' },
    { name: 'Rajesh', code: '2224', number: '8019456167' },
    { name: 'Mukesh', code: '2225', number: '8019456168' },
    { name: 'Naresh', code: '2226', number: '8019456169' },
    { name: 'Kiran', code: '2227', number: '8019456170' },
    { name: 'Vikram', code: '2228', number: '8019456171' },
    { name: 'Ajay', code: '2229', number: '8019456172' },
    { name: 'Vijay', code: '2230', number: '8019456173' },
  ];

  const getEachDetails = (type: string, listCfa: any) => {
    
    return listCfa.map((item, index) => (
      <div className="each-scheme-cfa-customer-details" key={index}>
        <div className="each-scheme-cfa-customer-details-avatar">
        <Avatar
            title={item?.name ?? 'NA'}
            cfa={true}
            size={25}
          />
        </div>
        <div className="each-scheme-cfa-customer-details-list">
          <span className="each-scheme-cfa-customer-details-list-name">
            {item?.name}
          </span>
          <div className="each-scheme-cfa-customer-details-extra">
            <span className="each-scheme-cfa-customer-details-extra-code">
              Code: {item?.code}
            </span>
            {type !== 'cfa' && (
              <span className="each-scheme-cfa-customer-details-extra-code">
               . +91- {item?.number}
              </span>
            )}
          </div>
        </div>
      </div>
    ));
  };

  const renderContent = () => {
    switch (type as string) {
      case 'AllCfa':
        return getAllDetails(SHARED_PNGS?.locationPng, "All CFAs", 200);
      case 'image':
        return getAllDetails(SHARED_PNGS?.customersPng, 'All Customers', 200);
      case 'video':
        return getEachDetails('cfa', listCfa);
      default:
        return getEachDetails('cfa', listCfa);
    }
  };
  return (
    <div className="scheme-details-container">
      <div className="scheme-details-container-header">
        <span className="scheme-details-container-title">
          Scheme Audience to
        </span>
        <span className="scheme-details-container-text">Customers</span>
      </div>
      <div>{renderContent()}</div>
    </div>
  );
};
