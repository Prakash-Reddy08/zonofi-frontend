import React from 'react';
import { createBoard } from '@wixc3/react-board';
import PrincipalHeaderNew from '../../../../libs/seller/components/src/lib/PrincipalHeaderNew/principal-header-new';

export default createBoard({
    name: 'PrincipalHeaderNew',
    Board: () => <PrincipalHeaderNew />,
    isSnippet: true,
});
