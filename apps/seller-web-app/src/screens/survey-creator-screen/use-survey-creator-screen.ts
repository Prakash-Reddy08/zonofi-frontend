import { useEffect, useMemo, useState } from 'react';
import { SurveyCreator } from 'survey-creator-react';
import './survey-creator-screen.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useCreateSurveyFormMutation,
  useLazySurveyDetailsQuery,
  useLazyUpdateSurveyFormByIdQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';

export const useSurveyCreatorScreen = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const formId = searchParams?.get('formId');

  const workspaceId = useAppSelector(getWorkspaceId);
  const [creator] = useState(() => new SurveyCreator({}));
  const [formDetails, setFormDetails] = useState({
    surveyJson: undefined,
    title: '',
    description: '',
  });

  const [createFormAPI, createFormAPIResponse] = useCreateSurveyFormMutation();
  const [fetchSurveyDetailsAPI, fetchSurveyDetailsAPIResponse] =
    useLazySurveyDetailsQuery();
  const [updateSurveyFormAPI, updateSurveyFormAPIResponse] =
    useLazyUpdateSurveyFormByIdQuery();

  const isBtnDisabled = useMemo(() => {
    let temp = formDetails?.surveyJson;
    if (temp) {
      delete temp['headerView'];
    }

    console.log('temp: ', temp);
    return createFormAPIResponse?.isLoading ||
      updateSurveyFormAPIResponse?.isLoading ||
      temp
      ? Object.keys(temp).length === 0
      : false;
  }, [formDetails, createFormAPIResponse, updateSurveyFormAPIResponse]);

  const isLoading = useMemo(() => {
    return (
      fetchSurveyDetailsAPIResponse?.isLoading ||
      fetchSurveyDetailsAPIResponse?.isFetching
    );
  }, [fetchSurveyDetailsAPIResponse]);

  const onSubmit = () => {
    createFormAPI({
      body: {
        title: formDetails?.title || '',
        description: formDetails?.description || '',
        formJson: formDetails?.surveyJson || {},
        formType: 'survey',
        workspaceId: workspaceId,
        isActive: true,
      },
      params: {
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onUpdate = () => {
    updateSurveyFormAPI({
      formId: formId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        title: formDetails?.title || '',
        description: formDetails?.description || '',
        formJson: formDetails?.surveyJson || {},
      },
    });
  };

  useEffect(() => {
    const handleModified = () => {
      const surveyJson = creator.JSON;

      setFormDetails({
        title: surveyJson?.title || '',
        description: surveyJson?.description || '',
        surveyJson: surveyJson,
      });

      console.log('Survey JSON:', surveyJson);
      console.log('Title:', surveyJson?.title);
      console.log('Description:', surveyJson?.description);
    };

    creator.onModified.add(handleModified);

    // Call once on mount
    handleModified();

    return () => {
      creator.onModified.remove(handleModified);
    };
  }, [creator]);

  useEffect(() => {
    if (
      createFormAPIResponse?.isSuccess ||
      updateSurveyFormAPIResponse?.isSuccess
    ) {
      navigate(ALL_ROUTES.SURVEYS_SCREEN.path);
    }
  }, [createFormAPIResponse, updateSurveyFormAPIResponse]);

  useEffect(() => {
    fetchSurveyDetailsAPI({
      formId: formId,
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  }, [formId]);

  useEffect(() => {
    if (fetchSurveyDetailsAPIResponse?.isSuccess) {
      let editFormJson = fetchSurveyDetailsAPIResponse?.data?.formJson;
      creator.JSON = editFormJson;
      setFormDetails({
        title: fetchSurveyDetailsAPIResponse?.data?.title,
        description: '',
        surveyJson: editFormJson,
      });
    }
  }, [fetchSurveyDetailsAPIResponse]);

  console.log(formDetails);

  return {
    onSubmit,
    onUpdate,
    isBtnDisabled,
    creator,
    createFormAPIResponse,
    fetchSurveyDetailsAPIResponse,
    updateSurveyFormAPIResponse,
    isLoading,
  };
};
