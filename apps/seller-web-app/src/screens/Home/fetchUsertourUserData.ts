import axios from 'axios';

export interface QueryBizUserRequest {
  first?: number;
  last?: number;
  after?: string;
  before?: string;
  query: {
    environmentId: string;
    segmentId: string;
  };
  orderBy: {
    field: string;
    direction: string;
  };
}

export interface QueryBizUserResponse {
  data: {
    queryBizUser: {
      totalCount: number;
      edges: Array<{
        cursor: string;
        node: {
          id: string;
          createdAt: string;
          externalId: string;
          environmentId: string;
          data: any;
        };
      }>;
      pageInfo: {
        startCursor: string;
        endCursor: string;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
      };
    };
  };
}

/**
 * Function to fetch user data from UserTour GraphQL API
 * @param params - The query parameters
 * @returns Promise with the query results
 */
export const fetchUsertourUserData = async (params: QueryBizUserRequest) => {
  try {
    // Get the authentication token from cookies or localStorage
    const authToken = document.cookie
      .split('; ')
      .find((row) => row.startsWith('*ut*access='))
      ?.split('=')[1];

    const response = await axios.post(
      'https://app.usertour.io/graphql',
      {
        query: `query queryBizUser($first: Int, $last: Int, $after: String, $before: String, $query: BizQuery!, $orderBy: BizOrder!) {
          queryBizUser(
            first: $first
            last: $last
            after: $after
            before: $before
            query: $query
            orderBy: $orderBy
          ) {
            totalCount
            edges {
              cursor
              node {
                id
                createdAt
                externalId
                environmentId
                data
              }
            }
            pageInfo {
              startCursor
              endCursor
              hasNextPage
              hasPreviousPage
            }
          }
        }`,
        variables: params,
      },
      {
        withCredentials: true, // Important for cookies
        headers: {
          'content-type': 'application/json',
          accept: '*/*',
          origin: 'https://app.usertour.io',
          referer:
            'https://app.usertour.io/env/cm93rer4908wcvqhtdt04q4xq/users',
          Authorization: authToken ? `Bearer ${authToken}` : undefined,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};
