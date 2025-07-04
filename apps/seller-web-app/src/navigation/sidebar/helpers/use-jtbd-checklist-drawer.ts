import {
  dispatch,
  getActiveModuleIndex,
  getJTBDDataFromFirebase,
  JTBDTourData,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useJTBDChecklistDrawer = () => {
  const navigate = useNavigate();
  const jtbdDataFromFirebase = useAppSelector(getJTBDDataFromFirebase);
  const activeModuleIndex = useAppSelector(getActiveModuleIndex);
  const [expanded, setExpanded] = useState<number>(activeModuleIndex);
  const [jtbdData, setJtbdData] = useState<JTBDTourData>(null);

  const goToHome = () => {
    navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  const handleChange =
    (order: number) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? order : 0);
    };

  const handleClose = () => {
    dispatch(updateIsTourActive(false));
  };

  const handleItemClick = (path: string) => {
    navigate(path);
  };

  useEffect(() => {
    setExpanded(activeModuleIndex);
  }, [activeModuleIndex]);

  useEffect(() => {
    if (jtbdDataFromFirebase) {
      const data = jtbdDataFromFirebase?.[0];
      const jtbdData = {
        title: data?.title,
        groups: data?.groups?.map((group) => {
          return {
            title: group?.title,
            order: group?.order,
            items: group?.items?.map((item) => {
              return {
                title: item?.title,
                event: item?.event,
                order: item?.order,
                onClick: () => {
                  navigate(item?.navigateUrl);
                },
              };
            }),
          };
        }),
      };
      setJtbdData(jtbdData);
    }
  }, [jtbdDataFromFirebase, navigate]);

  return {
    expanded,
    goToHome,
    handleChange,
    handleClose,
    handleItemClick,
    jtbdData,
  };
};
