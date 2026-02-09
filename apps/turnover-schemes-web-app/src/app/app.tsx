import React, { useEffect } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { AppNavigator } from './navigation/app-navigator';
import { PersistGate } from 'redux-persist/integration/react';
import {
  GraphQLReduxContext,
  persistor as graphQLPersistor,
  store as graphQLStore,
} from '@zonofi/graph-ql-store';
import {
  useLazyGetTurnoverConfigQuery,
  updateSchemeType,
  getWorkspaceId,
  useAppSelector,
  dispatch,
} from '@zonofi/seller-rtk-store';
import './app.scss';

// Component to handle scheme type fetching from seller-rtk-store
const SchemeTypeFetcher: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchTurnoverConfig] = useLazyGetTurnoverConfigQuery();

  useEffect(() => {
    const fetchSchemeType = async () => {
      if (!workspaceId) {
        return;
      }

      try {
        const response = await fetchTurnoverConfig({
          workspaceId: workspaceId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();

        // Extract scheme type from config.schema_type
        // Map "Value based" -> "VALUE", "Points based" -> "POINTS"
        const schemaType = (response?.config as any)?.schema_type;
        if (schemaType) {
          const normalizedType = schemaType.toLowerCase().trim();
          if (normalizedType.includes('point')) {
            dispatch(updateSchemeType('POINTS'));
          } else if (normalizedType.includes('value')) {
            dispatch(updateSchemeType('VALUE'));
          } else {
            // Default to 'VALUE' if unknown
            dispatch(updateSchemeType('VALUE'));
          }
        } else {
          // Default to 'VALUE' if not found
          dispatch(updateSchemeType('VALUE'));
        }
      } catch (error) {
        console.error('Error fetching scheme type from config:', error);
        // Default to 'VALUE' on error
        dispatch(updateSchemeType('VALUE'));
      }
    };

    fetchSchemeType();
  }, [workspaceId, fetchTurnoverConfig]);

  return null;
};

const App: React.FC = () => {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
      }}
    >
      <SchemeTypeFetcher />
      {/* GraphQL store provider for standalone development */}
      <ReduxProvider store={graphQLStore} context={GraphQLReduxContext}>
        <PersistGate loading={null} persistor={graphQLPersistor}>
          <AppNavigator />
        </PersistGate>
      </ReduxProvider>
    </div>
  );
};

export default App;
