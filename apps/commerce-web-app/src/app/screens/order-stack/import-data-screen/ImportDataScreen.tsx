import React, { useState } from 'react';
import { ROUTES } from '../../../navigation';
import { View } from 'react-native';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import {ImportDataList,  ImportDataHeader} from '@zonofi/commerce-order-stack';

export const ImportDataScreen: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false)
    const importTableDummyData = [
      {
        id: '1',
        serialNo: 1,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '2',
        serialNo: 2,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: '',
        masterSKU: '',
        status: 'Product Not Matched',
      },
      {
        id: '3',
        serialNo: 3,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '4',
        serialNo: 4,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '5',
        serialNo: 5,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '6',
        serialNo: 6,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: '',
        masterSKU: '',
        status: 'Product Not Matched',
      },
      {
        id: '7',
        serialNo: 7,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '8',
        serialNo: 8,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '9',
        serialNo: 9,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
      {
        id: '10',
        serialNo: 10,
        title: 'Goodknight Active +Coil (Low Smoke )',
        sku: '834AE36442',
        masterDataTitle: 'Goodknight Active +Coil (Low Smoke )',
        masterSKU: '834AE36442',
        status: 'Product Matched',
      },
  ]
   return  (
      <LinearGradientCard cardStyle={{ width: '100%', height: '100%' }}>
      {isLoading ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <ImportDataHeader />
          <ImportDataList
             importData={importTableDummyData}
             sortBySerialNO={'ASC'}
             sortByStatus={'Product Matched'} 
          />
        </>
      )}
      </LinearGradientCard>
   )  
}

export default ImportDataScreen