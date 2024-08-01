import React, { useEffect, useMemo, useState } from 'react';
import { ColumnMapping, Customers, Invoices } from '../views';
import { ActiveStep, ERPData } from '../model';
import { ProductData, dummyCustomers, dummyInvoices } from '../dummydata';
import Products from '../views/products';
import { ErpUploadBatchDetailsResponse } from '@zonofi/seller-rtk-store';

export const useERPDataSyncPreview = (
  erpBatchDetailsAPIResponse: ErpUploadBatchDetailsResponse,
  erpBatchDetailsSuccess: boolean
) => {
  enum MasterEnum {
    'BATCH_MASTER' = 'BATCH_MASTER',
    'CFA_MASTER' = 'CFA_MASTER',
    'CUSTOMER_MASTER' = 'CUSTOMER_MASTER',
    'DIVISION_MASTER' = 'DIVISION_MASTER',
    'HEADER_DIVISION_MASTER' = 'Head HEADER_DIVISION_MASTER',
    'PRODUCT_MASTER' = 'PRODUCT_MASTER',
    'LEDGER_DETAILS' = 'LEDGER_DETAILS',
    'ORDER_INBOUND' = 'ORDER_INBOUND',
    'RETURN_ORDER_INBOUND' = 'RETURN_ORDER_INBOUND',
    'INVOICE_INBOUND' = 'INVOICE_INBOUND',
  }
  enum MasterToStepperEnum {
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
  const [activeStep, setActiveStep] = useState<string>('Customers');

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
            uploadBatchId={
              erpBatchDetailsAPIResponse?.records?.filter(
                (item) => item?.entity === MasterEnum.CUSTOMER_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Products':
        return (
          <Products
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.records?.filter(
                (item) => item?.entity === MasterEnum.PRODUCT_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Invoices':
        return (
          <Invoices
            erpData={erpData}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.records?.filter(
                (item) => item?.entity === MasterEnum.INVOICE_INBOUND
              )?.[0]?.id
            }
          />
        );
      default:
        return (
          <Products
            erpData={erpData}
            updateErpData={updateErpData}
            onSkipStep={onSkipStep}
            onContinue={onContinue}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.records?.filter(
                (item) => item?.entity === MasterEnum.PRODUCT_MASTER
              )?.[0]?.id
            }
          />
        );
    }
  };

  const getOrderedEntitySteps = (data) => {
    const data2 = [...data];
    const entityOrder = [
      'CUSTOMER_MASTER',
      'PRODUCT_MASTER',
      'INVOICE_INBOUND',
    ];
    const orderedEntitySteps = data2?.sort((a, b) => {
      const indexA = entityOrder.indexOf(a.entity);
      const indexB = entityOrder.indexOf(b.entity);

      if (indexA < indexB) return -1;
      if (indexA > indexB) return 1;
      return 0;
    });

    return orderedEntitySteps;
  };

  useEffect(() => {
    if (
      erpBatchDetailsSuccess &&
      erpBatchDetailsAPIResponse?.records?.length !== 0
    ) {
      const orderedDara = getOrderedEntitySteps(
        erpBatchDetailsAPIResponse?.records
      );

      setSteps(
        orderedDara.map((item) => {
          if (MasterToStepperEnum[item?.entity]) {
            return MasterToStepperEnum[item?.entity];
          }
          return 'Invalid Step';
        })
      );
      setActiveStep(
        MasterToStepperEnum[
          getOrderedEntitySteps(erpBatchDetailsAPIResponse?.records)[0]?.entity
        ]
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
