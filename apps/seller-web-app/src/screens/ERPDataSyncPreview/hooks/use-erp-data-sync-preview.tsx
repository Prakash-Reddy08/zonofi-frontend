import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  Customers,
  Invoices,
  Products,
  Ledger,
  PriceList,
  OrderInbound,
  CartInbound,
  Divisions,
} from '../views';
import { MasterToStepperEnum } from '../model';
import {
  ListErpUploadsStatus,
  MasterEnum,
  dispatch,
  updateAppliedFilters,
  useErpUploadBatchDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Cfas } from '../views/cfas';
import { BeatPlans } from '../views/beatPlans';
import TrialBalance from '../views/trial-balance';
import { DispatchInbound } from '../views/dispatch-inbound';

export const useERPDataSyncPreview = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { theme } = useContext(ThemeContext);
  const [steps, setSteps] = useState<string[]>([]);
  const [activeStep, setActiveStep] = useState<string>('');
  const erpBatchId = params?.get('batchId');
  const erpBatchStatus = params?.get('status') as ListErpUploadsStatus;

  const [erpBatchDetailsAPI, erpBatchDetailsAPIResponse] =
    useErpUploadBatchDetailsMutation();

  const onContinue = () => {
    let isLastStep = false;
    isLastStep = steps?.indexOf(activeStep) === steps?.length - 1;
    if (isLastStep) {
      navigate(ALL_ROUTES.BULK_IMPORTS.path, {
        state: 'erp',
      });
    } else {
      setActiveStep(steps[steps?.indexOf(activeStep) + 1]);
    }
  };

  const getActiveStep = (activeStep: string) => {
    switch (activeStep) {
      case 'Customers':
        return (
          <Customers
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.CUSTOMER_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Products':
        return (
          <Products
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.PRODUCT_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Invoices':
        return (
          <Invoices
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.INVOICE_INBOUND
              )?.[0]?.id
            }
          />
        );
      case 'Ledgers':
        return (
          <Ledger
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.LEDGER_DETAILS
              )?.[0]?.id
            }
          />
        );
      case 'Price List':
        return (
          <PriceList
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.PRICE_LIST
              )?.[0]?.id
            }
          />
        );
      case 'Cart Inbound':
        return (
          <CartInbound
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.CART_INBOUND
              )?.[0]?.id
            }
          />
        );
      case 'Order Inbound':
        return (
          <OrderInbound
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.ORDER_INBOUND
              )?.[0]?.id
            }
          />
        );
      case 'CFAs':
        return (
          <Cfas
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.CFA_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Beat Plan':
        return (
          <BeatPlans
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.BEATPLAN_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Divisions':
        return (
          <Divisions
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.DIVISION_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Trial Balance':
        return (
          <TrialBalance
            onContinue={onContinue}
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.TRIALBALANCE_MASTER
              )?.[0]?.id
            }
          />
        );
      case 'Dispatch Inbound':
        return (
          <DispatchInbound
            isLastPage={steps?.indexOf(activeStep) === steps?.length - 1}
            onContinue={onContinue}
            uploadBatchId={
              erpBatchDetailsAPIResponse?.data?.records?.filter(
                (item) => item?.entity === MasterEnum.DISPATCH_INBOUND
              )?.[0]?.id
            }
          />
        );
      default:
        return <div></div>;
    }
  };

  const getOrderedEntitySteps = (data) => {
    const data2 = [...data];
    const entityOrder = [
      'CUSTOMER_MASTER',
      'TRIALBALANCE_MASTER',
      'PRODUCT_MASTER',
      'INVOICE_INBOUND',
      'LEDGER_DETAILS',
      'PRICE_LIST',
      'CFA_MASTER',
      'BEATPLAN_MASTER',
      'DIVISION_MASTER',
      'ORDER_INBOUND',
      'CART_INBOUND',
      'DISPATCH_INBOUND',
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

  const getErpStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.PREPARING:
      case ListErpUploadsStatus.CONFIRMED:
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            READY
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
              ...theme.fontConfig.medium,
            }}
          >
            COMPLETED
          </span>
        );
      default:
        return <>-</>;
    }
  };

  useEffect(() => {
    if (
      erpBatchDetailsAPIResponse?.isSuccess &&
      erpBatchDetailsAPIResponse?.data?.records?.length !== 0
    ) {
      const orderedSteps = getOrderedEntitySteps(
        erpBatchDetailsAPIResponse?.data?.records
      );

      setSteps(
        orderedSteps.map((item) => {
          if (MasterToStepperEnum[item?.entity]) {
            return MasterToStepperEnum[item?.entity];
          }
          return 'Invalid Step';
        })
      );
      setActiveStep(
        MasterToStepperEnum[
          getOrderedEntitySteps(erpBatchDetailsAPIResponse?.data?.records)[0]
            ?.entity
        ]
      );
    }
  }, [erpBatchDetailsAPIResponse]);

  useEffect(() => {
    dispatch(updateAppliedFilters());
  }, [activeStep]);

  useEffect(() => {
    if (erpBatchId) {
      erpBatchDetailsAPI({
        erpBatchId,
        params: {
          pageNo: 1,
          pageSize: 20,
        },
      });
    }
  }, []);

  return {
    steps,
    activeStep,
    setActiveStep,
    getActiveStep,
    onContinue,
    getErpStatusTag,
    erpBatchDetailsAPIResponse,
  };
};
