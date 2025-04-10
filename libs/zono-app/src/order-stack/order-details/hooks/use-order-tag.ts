import {
  getSearchKey,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useApplyTagMutation,
  useCreateTagMutation,
  useGetLoggedInUserType,
  useLazyTagListQuery,
} from '@zonofi/seller-rtk-store';
import { Tags } from '../../../types';
import React from 'react';
import { Strings } from '../../../constants';

interface orderTagParams {
  orderTags?: Tags[];
  orderIds: number[];
}

export const useOrderTag = ({ orderTags = [], orderIds }) => {
  //apis
  const [fetchTag, fetchTagRes] = useLazyTagListQuery();
  // update and new tag create
  const [createTag, createTagRes] = useCreateTagMutation();

  const [applyTag, applyTagRes] = useApplyTagMutation();

  // state variables
  const searchKey = useAppSelector(getSearchKey);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const [tags, setTags] = React.useState<Tags[]>([]);
  const [unSelectedTags, setUnSelectedTags] = React.useState<Tags[]>([]);
  const [selectedTags, setSelectedTags] = React.useState<Tags[]>(orderTags);
  const [searchedSelectedTags, setSearchedSelectedTags] =
    React.useState<Tags[]>(selectedTags);
  const [searchedUnSelectedTags, setSearchedUnSelectedTags] =
    React.useState(unSelectedTags);
  const sellerWorkspaceId = isDistributor
    ? selectedPrincipal?.principalWorkspaceId
    : workspaceId;

  // permissions and conditions
  const canTagsApply = !isDistributor;
  const canTagsEdit = userData?.workspaceRoles?.includes(Strings.ADM);

  const onFetchTags = () => {
    fetchTag({
      workspaceId: sellerWorkspaceId,
      sellerWorkspaceId,
    });
  };

  const onCreateNewTag = (tagName: string) => {
    createTag({
      workspaceId: sellerWorkspaceId || workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      name: tagName,
      isStatic: true,
    });
  };

  const onDeleteTag = (tagId: number) => {
    createTag({
      workspaceId: sellerWorkspaceId || workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      id: tagId,
      isArchived: true,
    });
  };

  const onUnSelectTag = (tag: Tags) => {
    applyTag({
      workspaceId: sellerWorkspaceId,
      body: {
        workspaceId: sellerWorkspaceId,
        orderIds,
        tagId: tag?.id,
        toBeRemoved: true,
      },
    });
  };

  const onSelectTag = (tag: Tags) => {
    applyTag({
      workspaceId: sellerWorkspaceId,
      body: {
        workspaceId: sellerWorkspaceId,
        orderIds,
        tagId: tag?.id,
      },
    });
  };

  const onLocalSelectTag = (tag: Tags) => {
    setUnSelectedTags((prev) => prev.filter((curTag) => curTag.id !== tag.id));
    setSelectedTags((prev) => [...prev, tag]);
  };

  const onLocalUnSelectTag = (tag: Tags) => {
    setSelectedTags((prev) => prev.filter((curTag) => curTag.id !== tag.id));
    setUnSelectedTags((prev) => [...prev, tag]);
  };

  const onUnSelectAllTags = () => {
    return Promise.all(
      tags.map((tag) => {
        onUnSelectTag(tag);
      })
    );
  };

  // side effects
  React.useEffect(() => {
    if (orderTags?.length) {
      setSelectedTags(orderTags);
    }
  }, [orderTags]);

  React.useEffect(() => {
    onFetchTags();
  }, [createTagRes]);

  React.useEffect(() => {
    if (fetchTagRes.isSuccess) {
      setTags(
        fetchTagRes.data.map((tag) => ({
          id: tag.id,
          name: tag.name,
        }))
      );
    }
  }, [fetchTagRes]);

  React.useEffect(() => {
    const tempSelectedTags = tags.filter((tag) =>
      selectedTags.find((stag) => stag.id === tag.id)
    );
    setSelectedTags(tempSelectedTags);
  }, [tags]);

  React.useEffect(() => {
    const unSelectedTags = tags.filter(
      (tag) => !selectedTags.find((sTag) => sTag.id === tag.id)
    );
    setUnSelectedTags(unSelectedTags);
  }, [selectedTags, tags]);

  React.useEffect(() => {
    if (searchKey) {
      const searchedSTags = selectedTags.filter((sTag) =>
        sTag?.name
          ?.toLocaleLowerCase()
          ?.includes(searchKey?.toLocaleLowerCase())
      );

      const searchedUnTags = unSelectedTags.filter((sTag) =>
        sTag?.name
          ?.toLocaleLowerCase()
          ?.includes(searchKey?.toLocaleLowerCase())
      );

      setSearchedSelectedTags(searchedSTags);
      setSearchedUnSelectedTags(searchedUnTags);
    } else {
      setSearchedSelectedTags(selectedTags);
      setSearchedUnSelectedTags(unSelectedTags);
    }
  }, [searchKey, selectedTags, unSelectedTags]);

  return {
    allTags: tags,
    onCreateNewTag,
    onDeleteTag,
    onUnSelectTag,
    onSelectTag,
    searchedSelectedTags,
    searchedUnSelectedTags,
    selectedTags,
    unSelectedTags,
    onLocalSelectTag,
    onLocalUnSelectTag,
    onUnSelectAllTags,

    // permissions,
    canTagsEdit,
    canTagsApply,
  };
};
