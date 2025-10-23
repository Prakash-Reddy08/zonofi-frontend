import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBusinessPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_PNGS } from '@zonofi/shared';
import { useMemo } from 'react';
import { getConfigValue } from '@zonofi/common';

const APP_ENV = getConfigValue('APP_ENV');

const PlanCodes = {
  EntrepreneurIN: 'ENTP001',
  SmallBusinessIN: 'SMB001',
  MediumBusinessIN: 'MSB001',
  EnterpriseIN: APP_ENV === 'QA' ? 'EP001' : 'EP002',
  EntrepreneurUS: 'ENTPUSD001',
  SmallBusinessUS: 'SMBUSD001',
  MediumBusinessUS: 'MSBUSD001',
  EnterpriseUS: 'USDEP001',
} as const;

enum PlanTierLevel {
  Entrepreneur = 'ENTREPRENEUR',
  SmallBusiness = 'SMALL_BUSINESS',
  MediumBusiness = 'MEDIUM_BUSINESS',
  Enterprise = 'ENTERPRISE',
}

const PLAN_TIER_THRESHOLDS = [
  { threshold: 500, tier: PlanTierLevel.SmallBusiness },
  { threshold: 2_000, tier: PlanTierLevel.MediumBusiness },
  { threshold: 4_000, tier: PlanTierLevel.Enterprise },
] as const;

enum CurrencyRegion {
  IN = 'IN',
  US = 'US',
}
const TIER_TO_PLAN_CODE: Record<
  CurrencyRegion,
  Record<PlanTierLevel, string>
> = {
  [CurrencyRegion.IN]: {
    [PlanTierLevel.Entrepreneur]: PlanCodes.EntrepreneurIN,
    [PlanTierLevel.SmallBusiness]: PlanCodes.SmallBusinessIN,
    [PlanTierLevel.MediumBusiness]: PlanCodes.MediumBusinessIN,
    [PlanTierLevel.Enterprise]: PlanCodes.EnterpriseIN,
  },
  [CurrencyRegion.US]: {
    [PlanTierLevel.Entrepreneur]: PlanCodes.EntrepreneurUS,
    [PlanTierLevel.SmallBusiness]: PlanCodes.SmallBusinessUS,
    [PlanTierLevel.MediumBusiness]: PlanCodes.MediumBusinessUS,
    [PlanTierLevel.Enterprise]: PlanCodes.EnterpriseUS,
  },
};

const PlanIcons: Record<string, string> = {
  [PlanCodes.EntrepreneurIN]: SHARED_PNGS.BusinessmanSolvingCustomrDoubts,
  [PlanCodes.SmallBusinessIN]: SHARED_PNGS.StreetCoffeeStall,
  [PlanCodes.MediumBusinessIN]: SHARED_PNGS.Shop,
  [PlanCodes.EnterpriseIN]: SHARED_PNGS.WareHouse,
  [PlanCodes.EntrepreneurUS]: SHARED_PNGS.BusinessmanSolvingCustomrDoubts,
  [PlanCodes.SmallBusinessUS]: SHARED_PNGS.StreetCoffeeStall,
  [PlanCodes.MediumBusinessUS]: SHARED_PNGS.Shop,
  [PlanCodes.EnterpriseUS]: SHARED_PNGS.WareHouse,
  // Add all possible plan codes for completeness
  EP001: SHARED_PNGS.WareHouse,
  EP002: SHARED_PNGS.WareHouse,
  USDEP001: SHARED_PNGS.WareHouse,
  USDEP002: SHARED_PNGS.WareHouse,
};

const EnterprisePlans = [
  PlanCodes.EnterpriseIN,
  PlanCodes.EnterpriseUS,
] as string[];

const EntrepreneurPlans = [
  PlanCodes.EntrepreneurIN,
  PlanCodes.EntrepreneurUS,
] as string[];

export const useGetPlansData = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [plansAPI, plansAPIResponse] = useLazyGetBusinessPlanDetailsQuery();

  const fetchPlans = () => {
    plansAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const { plans, currency } = useMemo(() => {
    const data = plansAPIResponse.data;
    let plans = data?.plans ?? [];
    const enterprisePlan = plans.filter((x) =>
      EnterprisePlans.includes(x.plan_code)
    );

    if (enterprisePlan.length > 0) {
      const otherPlans = plans.filter(
        (x) => !EnterprisePlans.includes(x.plan_code)
      );

      plans = [...otherPlans, ...enterprisePlan];
    }

    return { plans, currency: data?.CurrencyCode ?? 'INR' };
  }, [plansAPIResponse.data]);

  const getPlansIcon = (planCode: string) => {
    return PlanIcons[planCode] ?? SHARED_PNGS.Shop;
  };

  const isEnterprisePlan = (planCode: string) => {
    return EnterprisePlans.includes(planCode);
  };

  const isEntrepreneurPlan = (planCode: string) => {
    return EntrepreneurPlans.includes(planCode);
  };

  const getTierLevelByOrders = (ordersPerQuarter: number) => {
    const region = currency === 'INR' ? 'IN' : 'US';
    let tierLevel: PlanTierLevel = PlanTierLevel.Entrepreneur;

    if (ordersPerQuarter < 0) {
      console.warn('Orders per quarter cannot be negative');
      return TIER_TO_PLAN_CODE[region][tierLevel];
    }

    // Find the highest threshold that meets or exceeds the order count
    for (const { threshold, tier } of PLAN_TIER_THRESHOLDS) {
      if (ordersPerQuarter >= threshold) {
        tierLevel = tier;
      }
    }

    return TIER_TO_PLAN_CODE[region][tierLevel];
  };

  return {
    fetchPlans,
    plans,
    currency,
    getPlansIcon,
    isEnterprisePlan,
    isEntrepreneurPlan,
    getTierLevelByOrders,
  };
};
