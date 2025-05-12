import { Api } from '../api';
import {
  GetSurveyFormByIdRequest,
  GetSurveyFormByIdResponse,
  ListSurveyFormsRequest,
  ListSurveyFormsResponse,
  SubmitSurveyFormRequest,
  SurveyDetailsRequest,
  SurveyDetailsResponse,
} from './model';

export const SurveyFormsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getSurveyFormById: builder.query<
      GetSurveyFormByIdResponse,
      GetSurveyFormByIdRequest
    >({
      query(arg) {
        return {
          url: `/hub/bot/api/v1/survey-forms/${arg?.formId}`,
          params: arg?.params,
          method: 'GET',
        };
      },
    }),
    submitSurveyForm: builder.mutation<any, SubmitSurveyFormRequest>({
      query(arg) {
        return {
          url: `/hub/bot/api/v1/survey-forms/${arg?.formId}/answers`,
          body: arg?.body,
          params: arg?.params,
          method: 'POST',
        };
      },
    }),
    listSurveyForms: builder.query<
      ListSurveyFormsResponse[],
      ListSurveyFormsRequest
    >({
      query(arg) {
        return {
          url: '/hub/bot/api/v1/survey-forms',
          params: arg?.params,
        };
      },
    }),
    surveyDetails: builder.query<SurveyDetailsResponse[], SurveyDetailsRequest>(
      {
        query(arg) {
          return {
            url: `/hub/bot/api/v1/survey-forms/${arg?.formId}/answers`,
            method: 'GET',
            params: arg?.params,
          };
        },
      }
    ),
  }),
});

export const {
  useLazyGetSurveyFormByIdQuery,
  useSubmitSurveyFormMutation,
  useLazyListSurveyFormsQuery,
  useLazySurveyDetailsQuery,
} = SurveyFormsApi;
