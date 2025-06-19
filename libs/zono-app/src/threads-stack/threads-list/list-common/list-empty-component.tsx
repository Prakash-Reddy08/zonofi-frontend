import { SVGS } from '../../../assets';
import { EmptyStateView } from '../../../common';
import { Strings } from '../../../constants';

export const ListEmptyComponent: React.FC<{ message?: string }> = ({
  message = Strings.NO_THREADS_FOUND,
}) => {
  return <EmptyStateView icon={<SVGS.Threads />} headerText={message} />;
};
