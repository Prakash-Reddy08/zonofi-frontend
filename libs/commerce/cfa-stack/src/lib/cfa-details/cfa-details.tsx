import { ScrollView, View } from 'react-native';
import React from 'react';
import { DetailsSection } from '@zonofi/shared';
import { CFAPriceList, CfaUpdateRequest } from '@zonofi/seller-rtk-store';
import { DetailsItem, PriceLists } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface CfaDetailsProps {
  locationId: string;
  details: CfaUpdateRequest & { priceLists: CFAPriceList[] };
}

export const CfaDetails: React.FC<CfaDetailsProps> = ({
  locationId,
  details,
}) => {
  const data = [
    {
      heading: 'CFA Details',
      value: (
        <View>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: '50%' }}>
              <DetailsItem
                heading={'Location Name'}
                value={details?.supplierName}
              />
            </View>
            <DetailsItem
              heading={'Cfa Code'}
              value={details?.fulfillmentLocationCode}
            />
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: '50%' }}>
              <DetailsItem
                heading={'Phone Number'}
                value={`+${details?.phone}`}
              />
            </View>
            <DetailsItem heading={'Email'} value={details?.email} />
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: '50%' }}>
              <DetailsItem heading={'GST'} value={details?.GSTNumber || '-'} />
            </View>
            <DetailsItem
              heading={'Physical Address'}
              value={details?.physicalAddress?.address1}
            />
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: '50%' }}>
              <DetailsItem heading={'Pin Code'} value={details?.postalCode} />
            </View>
            <DetailsItem heading={'City'} value={details?.city?.name} />
          </View>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: '50%' }}>
              <DetailsItem heading={'State'} value={details?.state?.name} />
            </View>
            <DetailsItem heading={'Country'} value={details?.country} />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Price List',
      value: (
        <PriceLists
          title="Price Lists"
          items={
            details?.priceLists?.map((item) => {
              return {
                subtitle: item?.criteria || '',
                title: item?.name || item?.code || '',
                date: item?.createdDate,
                status: item?.isActive ? 'Active' : 'Expired',
              };
            }) || []
          }
        />
      ),
      divider: true,
    },
    {
      heading: 'Divisions & Customers',
      value: (
        <View style={{ flexDirection: 'row' }}>
          <View style={{ width: '50%' }}>
            <DetailsItem
              heading={'No. Of Divisions'}
              value={details?.numberOfDivisions?.toString()}
            />
          </View>
          <DetailsItem
            heading={'No. Of Customers'}
            value={details?.numberOfCustomers?.toString()}
          />
        </View>
      ),
      divider: false,
    },
  ];
  return (
    <div className="cfa-details-drawer-details">
      {data.map((item) => (
        <DetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </div>
  );
};
