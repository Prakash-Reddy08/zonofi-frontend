import {
  getSearchKey,
  RecentSearchTypes,
  useAppSelector,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, SearchView } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { CustomerCheckinCard } from './customer-checkin-card';

interface Props {
  onClose: () => void;
  data: VisitResponse[];
  // todo
  filterType?: string;
}

export const CheckinSearchView: React.FC<Props> = ({ data, onClose }) => {
  const searchTerm = useAppSelector(getSearchKey);
  const [searchData, setSearchData] = React.useState<VisitResponse[]>(data);

  React.useEffect(() => {
    if (searchTerm.length > 2) {
      const filteredData = data.filter(
        (item) =>
          item?.employeeName
            ?.toLowerCase()
            .includes(searchTerm?.toLowerCase()) ||
          item?.teamMemberDetails?.employeeName
            ?.toLowerCase()
            .includes(searchTerm?.toLowerCase())
      );
      setSearchData(filteredData);
    } else {
      setSearchData(data);
    }
  }, [searchTerm]);

  return (
    <React.Fragment>
      <View
        style={[
          { backgroundColor: colors['lightTheme'].header },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <AnimatedSearchBar
          onPress={onClose}
          placeholder={Strings.SEARCH}
          recentSearchType={RecentSearchTypes.MEMBERS}
        />
      </View>
      <SearchView<VisitResponse>
        recentSearchType={RecentSearchTypes.MEMBERS}
        searchedResponseItems={searchData}
        isLoading={false}
        recordsFound={searchData?.length || 0}
        searchListElement={(item: VisitResponse, index) => (
          <CustomerCheckinCard key={index} item={item} />
        )}
      />
    </React.Fragment>
  );
};
