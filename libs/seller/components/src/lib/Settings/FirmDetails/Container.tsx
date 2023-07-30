import { AlertMessage } from '../../AlertMessage';
import {
  isValidEmail,
  isValidName,
  isValidPostcode,
  isValidState,
} from '@zonofi/seller-utilities';
import React, { useState, useEffect } from 'react';
import FirmDetails from './FirmDetails';
import {
  getHierarchyItems,
  getWorkspace,
  useAppSelector,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';

const Container = (props) => {
  const {userData} = props
  const [name, setName] = useState('');
  const [spaceName, setSpaceName] = useState('');
  const [apartment, setApartment] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [suburb, setSubUrb] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('');
  const [postcode, setPostCode] = useState('');
  const [currency, setCurrency] = useState('');
  const [timeZone, setTimeZone] = useState('');
  const [hierarchyName, setHierarchyName] = useState('');
  const [routesHierarchyName, setRoutesHieararchyName] = useState('');
  const [hierarchyId, setHierarchyId] = useState('');
  const [routesHierarchyId, setRoutesHierarchyId] = useState('');
  const [isSaveActive, setIsSaveActive] = useState(false);
  const [hierarchyData, setHierarchyData] = useState<any[]>();
  const [firmEmail, setFirmEmail] = useState('');
  const [gst, setGst] = useState('');
  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = workspaceData.id;
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const hierarchyList = getHierarchyItems();
  const throwError = () => {
    setIsLoading(false);
    AlertMessage('SOMETHING WENT WRONG', 'Please try again!');
  };

  const { setIsLoading } = props;

  const setFirmDetailsIntialValues = () => {
    const physicalAddress = workspaceData?.businessDetails?.physicalAddress;
    const initialAddress = workspaceData?.address;

    setName(workspaceData?.businessDetails?.companyName || '');
    setApartment(physicalAddress?.apartment ?? '');
    setNeighborhood(
      physicalAddress?.neighborhood ?? initialAddress?.neighborhood ?? ''
    );
    setSubUrb(physicalAddress?.suburb ?? initialAddress?.suburb ?? '');
    setCity(physicalAddress?.city ?? initialAddress?.city ?? '');
    setState(physicalAddress?.state ?? initialAddress?.state ?? '');
    setCountry(physicalAddress?.country ?? initialAddress?.country ?? '' );
    setPostCode(physicalAddress?.postcode ?? initialAddress?.postcode ?? '');
    setCurrency(workspaceData?.defaultCurrencyCode ?? '');
    setTimeZone(workspaceData?.timeZone ?? '');
    setHierarchyId(workspaceData?.businessDetails?.routeHierarchy ?? '');
    setRoutesHierarchyId(workspaceData?.businessDetails?.routeHierarchy ?? '');
    setSpaceName(workspaceData?.spaceName ?? '');
    setFirmEmail(userData?.email
      ?? '');
    setGst(userData?.gstNumber ?? '');
  };

  useEffect(() => {
    setFirmDetailsIntialValues();
    setIsSaveActive(false);
    setIsLoading(false);
    setHierarchyData(getHierarchyData());
  }, [workspaceData]);

  useEffect(() => {
    setHierarchyName(getHierarchyNameById('communication'));
    setRoutesHieararchyName(getHierarchyNameById('routes'));
  }, [hierarchyId, routesHierarchyId]);

  const getHierarchyData = () => {
    const data = hierarchyList.map((item) => item.name);
    return data;
  };

  const getHierarchyNameById = (type) => {
    let selectId =
      type === 'communication'
        ? workspaceData?.businessDetails?.communicationHierarchy
        : workspaceData?.businessDetails?.routeHierarchy;
    const items = hierarchyList.filter((item) => item.id === selectId);
    return items[0]?.name;
  };

  const getHierarchyIdByName = (type) => {
    let selectName =
      type === 'communication' ? hierarchyName : routesHierarchyName;
    const items = hierarchyList.filter((item) => item.name === selectName);
    return items[0]?.id;
  };

  const saveFirmDetails = async () => {
    setIsLoading(true);
    const physicalAddress = {
      apartment,
      neighborhood,
      suburb,
      city,
      state,
      postcode,
    };
    if (!isValidName(name)) {
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (!isValidEmail(firmEmail)) {
      AlertMessage('INVALID EMAIL', 'Please enter a valid email');
    } else if (!isValidName(apartment)) {
      AlertMessage('INVALID APARTMENT', 'Please enter a valid apartment name');
    } else if (!isValidName(neighborhood)) {
      AlertMessage('INVALID STREET', 'Please enter a valid street name');
    } else if (!isValidName(suburb)) {
      AlertMessage('INVALID AREA', 'Please enter a valid area name');
    } else if (!isValidName(city)) {
      AlertMessage('INVALID CITY', 'Please enter a valid city name');
    } else if (!isValidState(state)) {
      AlertMessage('INVALID STATE', 'Please enter a valid state name');
    } else if (!isValidPostcode(postcode)) {
      AlertMessage('INVALID PINCODE', 'Please enter a valid pincode');
      // } else if (!isValidGST(gst)) {
      //   AlertMessage('INVALID GST', 'Please enter a valid GST Number');
    } else {
      const response = await props.updateWorkspaceDetails({
        physicalAddress,
        workspaceId,
        companyName: name,
        defaultCurrencyCode: currency,
        timeZone: timeZone,
        communicationHierarchy: getHierarchyIdByName('communication'),
        spaceName: spaceName,
        companyEmail: firmEmail,
        routeHierarchy: getHierarchyIdByName('routes'),
        gstin: gst,
      });

      if (response?.data?.id !== null) {
        fetchWorkspace();
      } else {
        setFirmDetailsIntialValues();
        throwError();
      }
    }
    setIsLoading(false);
  };

  return (
    <FirmDetails
      gst={gst ?? ''}
      name={name}
      spaceName={spaceName}
      apartment={apartment}
      neighborhood={neighborhood}
      suburb={suburb}
      city={city}
      state={state}
      country={country}
      postcode={postcode}
      currency={currency}
      timeZone={timeZone}
      hierarchyName={hierarchyName}
      setName={setName}
      setSpaceName={setSpaceName}
      setApartment={setApartment}
      setNeighborhood={setNeighborhood}
      setSubUrb={setSubUrb}
      setCity={setCity}
      setState={setState}
      setPostCode={setPostCode}
      setCurrency={setCurrency}
      setTimeZone={setTimeZone}
      setHierarchyName={setHierarchyName}
      setRoutesHieararchyName={setRoutesHieararchyName}
      routesHierarchyName={routesHierarchyName}
      setIsSaveActive={setIsSaveActive}
      isSaveActive={isSaveActive}
      onSaveClick={saveFirmDetails}
      hierarchyData={hierarchyData}
      firmEmail={firmEmail}
      setFirmEmail={setFirmEmail}
      workspaceData={workspaceData}
      setGst={setGst}
      {...props}
    />
  );
};

export default Container;
