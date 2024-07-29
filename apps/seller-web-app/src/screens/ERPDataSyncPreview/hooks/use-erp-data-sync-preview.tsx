import React, { useEffect, useMemo, useState } from 'react';
import { ColumnMapping, Customers, Invoices } from '../views';
import { ActiveStep, ERPData } from '../model';
import { ProductData, dummyCustomers, dummyInvoices } from '../dummydata';
import Products from '../views/products';
import { ErpUploadBatchDetailsResponse } from '@zonofi/seller-rtk-store';

export const useERPDataSyncPreview = (
  erpBatchDetailsAPIResponse: ErpUploadBatchDetailsResponse
) => {
  enum MasterEnum {
    'BATCH_MASTER' = 'Batchs',
    'CFA_MASTER' = 'CFAs',
    'CUSTOMER_MASTER' = 'Customers',
    'DIVISION_MASTER' = 'Divisions',
    'HEADER_DIVISION_MASTER' = 'Head Divisions',
    'PRODUCT_MASTER' = 'Products',
    'LEDGER_DETAILS' = 'Ledgers',
    'ORDER_INBOUND' = 'Orders',
    'RETURN_ORDER_INBOUND' = 'Returns',
    'INVOICE_INBOUND' = 'Invoices',
  }

  const [erpData, setErpData] = useState<ERPData>({
    customers: [...dummyCustomers],
    products: [...ProductData],
    invoices: [...dummyInvoices],
  });

  // 'Column Mapping',
  // 'Customers',
  // 'Products',
  // 'Invoices',

  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<string>();

  const onSkipStep = () => {
    setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
  };

  const onContinue = () => {
    setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
  };

  const onMapColumns = () => {
    setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
  };

  const updateErpData = (updatedData: ERPData) => {
    setErpData(updatedData);
  };

  const isMapColumnDisable = useMemo(() => {
    return false;
  }, []);

  const getActiveStep = (activeStep: string) => {
    switch (activeStep) {
      case 'Column Mapping':
        return (
          <ColumnMapping
            onMapColumns={onMapColumns}
            isMapColumnDisable={isMapColumnDisable}
          />
        );
      case 'Customers':
        return (
          <Customers
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
          />
        );
      case 'Products':
        return (
          <Products
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
          />
        );
      case 'Invoices':
        return <Invoices erpData={erpData} />;
      default:
        return (
          <Customers
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
          />
        );
    }
  };

  useEffect(() => {
    if (erpBatchDetailsAPIResponse?.records?.length !== 0) {
      setSteps(
        erpBatchDetailsAPIResponse?.records?.map((item) => {
          if (MasterEnum[item?.entity]) {
            return MasterEnum[item?.entity];
          }
          return 'Invalid Step';
        })
      );
      setActiveStep(
        MasterEnum[erpBatchDetailsAPIResponse?.records?.[0]?.entity]
      );
    }
  }, [erpBatchDetailsAPIResponse]);

  return {
    steps,
    activeStep,
    setActiveStep,
    getActiveStep,
    erpData,
    setErpData,
    onSkipStep,
    onContinue,
  };
};
