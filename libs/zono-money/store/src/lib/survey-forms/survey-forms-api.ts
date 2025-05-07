import { zonoApi } from '../api';
import {
  GetSurveyFormByIdRequest,
  GetSurveyFormByIdResponse,
  SubmitSurveyFormRequest,
} from './survey-forms-model';

export const SurveyFormsApi = zonoApi.injectEndpoints({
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
  }),
});

export const { useLazyGetSurveyFormByIdQuery, useSubmitSurveyFormMutation } =
  SurveyFormsApi;
//http://localhost:4200/survey/e1449693-2a5c-11f0-8592-02b2e930e7e7
