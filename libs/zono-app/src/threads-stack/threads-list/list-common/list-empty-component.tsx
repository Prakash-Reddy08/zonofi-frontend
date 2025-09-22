import { SVGS } from '../../../assets';
import { EmptyStateView } from '../../../common';
import { ACTUAL_HEIGHT } from '../../../constants';
import { Strings } from '../../../locales';

export const ListEmptyComponent: React.FC<{ message?: string }> = ({
  message = Strings.NO_THREADS_FOUND,
}) => {
  return (
    <EmptyStateView
      icon={<SVGS.Threads />}
      headerText={message}
      containerStyle={[{ height: ACTUAL_HEIGHT }]}
    />
  );
};
