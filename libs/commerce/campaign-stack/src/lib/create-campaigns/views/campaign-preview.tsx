import React from 'react';
import {
  GetString,
  ZoDatePicker,
  ZoInputText,
  ZoSelect,
  ZoTimePicker,
} from '@zonofi/zo-components';
import {
  InputText,
  SHARED_SVGS,
  globalStyles,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import './image-upload-modal-content.scss';
import Switch from 'react-js-switch';
import { Option } from 'lucide-react';
import {
  CampaignMessage,
  getWorkspace,
  useAppSelector,
  CampaignDataProps,
  TriggerOnWeekDay,
  FrequencyWeekDays,
  RepeatTypeEnum,
  FrequencyWeekDay,
  AdSource,
} from '@zonofi/seller-rtk-store';
import { Radio, Tooltip } from '@mui/material';
import { TeamMembers } from './team-members';
import { TemMemberListState } from '../hooks/useTeamMembers';
import { BotList } from './bot-list';

interface CampaignPreviewProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  getCampaignFrequencyText: () => string;
  setOpenTeamMemberDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openTeamMemberDrawer: boolean;
  setTeamMembers: React.Dispatch<React.SetStateAction<TemMemberListState[]>>;
  teamMembers: TemMemberListState[];
  isJourneyFlow?: boolean;
}
export const CampaignPreview: React.FC<CampaignPreviewProps> = ({
  campaignData,
  onChange,
  getCampaignFrequencyText,
  setOpenTeamMemberDrawer,
  openTeamMemberDrawer,
  setTeamMembers,
  teamMembers,
  isJourneyFlow,
}) => {
  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  return (
    <div
      className="campaign-preview-wrapper"
      style={{ ...(isJourneyFlow ? { width: '100%' } : {}) }}
    >
      <div className="campaign-preview">
        {campaignData?.audienceType !== 'events' &&
          campaignData?.adSource !== AdSource.CTWA &&
          campaignData?.adSource !== AdSource.INDIAMART && (
            <>
              <div className="campaign-preview-card">
                <div className="campaign-form-card-content">
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                    }}
                  >
                    <GetString
                      text="Schedule Campaign"
                      fontSize="16px"
                      fontStyle="semibold"
                    />
                    <GetString
                      text="Optional"
                      fontSize="12px"
                      style={{
                        backgroundColor: '#F0F0F0',
                        borderRadius: 4,
                        padding: 4,
                        ...globalStyles.mT4,
                        ...globalStyles.mL4,
                      }}
                    />
                  </div>

                  <Switch
                    value={campaignData?.scheduleEnable}
                    backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                    borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                    color={campaignData?.scheduleEnable ? '#FFFFFF' : '#8C8C8C'}
                    size={30}
                    onChange={() => {
                      onChange('scheduleEnable', !campaignData?.scheduleEnable);
                      onChange('campaignFrequencyEnable', false);
                    }}
                  />
                </div>
                <GetString
                  text={
                    'If the campaign is not scheduled, it will be published immediately, and customers will receive the campaign message to place their orders right away.'
                  }
                  fontSize="14px"
                  fontColor="#8C8C8C"
                />
                {campaignData?.scheduleEnable && (
                  <>
                    <div className="scheduler-tool-tip-info">
                      <img src={SHARED_SVGS.InfoIcon} />
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexColumn,
                          ...globalStyles.mL12,
                        }}
                      >
                        <GetString
                          text={'Tip'}
                          fontStyle="semibold"
                          fontSize="12px"
                        />
                        <GetString
                          text={
                            'Always schedule campaign for 10:00 AM to reach early morning buyers and boost visibility.'
                          }
                          fontSize="12px"
                        />
                      </div>
                    </div>

                    {campaignData?.customerLevelCampaignFrequency ? (
                      <div
                        className="scheduler-tool-tip-info"
                        style={{
                          backgroundColor: '#FFEBC2',
                          ...globalStyles.mT8,
                        }}
                      >
                        <img
                          src={SHARED_SVGS.InfoIcon}
                          style={{
                            height: 16,
                            width: 16,
                            ...globalStyles.mR4,
                          }}
                        />

                        <GetString
                          text={
                            'Campaign starts date is scheduled in the customer level'
                          }
                          fontSize="12px"
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          width: '100%',
                          gap: 8,
                          ...globalStyles.mT10,
                        }}
                      >
                        <div style={{ width: '18%' }}>
                          <GetString text={'Activating on:'} fontSize="12px" />
                        </div>

                        <div style={{ width: '30%', ...globalStyles.mR10 }}>
                          <ZoDatePicker
                            label={''}
                            disablePast
                            error={false}
                            onChange={(val) => {
                              onChange('startDate', val);
                            }}
                            isRequired={true}
                            title={''}
                            value={campaignData?.startDate ?? ''}
                            placeholder="DD/MM/YYYY"
                            endAdornment={getImageIcon(
                              SHARED_SVGS.CalendarIcon,
                              '0px',
                              '15px'
                            )}
                            height={38}
                            inputFieldProps={{ padding: '8px 10px' }}
                            dateFeildStyleProps={{ padding: '8px 10px' }}
                          />
                        </div>
                        <div style={{ width: '30%' }}>
                          <ZoTimePicker
                            label=""
                            placeholder="HH:MM"
                            value={campaignData?.startTime ?? ''}
                            onChange={(newValue) => {
                              onChange('startTime', newValue);
                            }}
                            endAdornment={getImageIcon(
                              SHARED_SVGS.TimeIcon,
                              '0px'
                            )}
                            error={false}
                            inputFieldProps={{ padding: '8px 10px' }}
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="campaign-preview-card">
                <div className="campaign-form-card-content">
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                    }}
                  >
                    <GetString
                      text="Campaign Recurrence"
                      fontSize="14px"
                      fontStyle="semibold"
                    />
                    <GetString
                      text="Optional"
                      fontSize="12px"
                      style={{
                        backgroundColor: '#F0F0F0',
                        borderRadius: 4,
                        padding: 4,
                        ...globalStyles.mT4,
                        ...globalStyles.mL4,
                      }}
                    />
                  </div>

                  <Switch
                    value={
                      campaignData?.campaignFrequencyEnable ||
                      ((campaignData?.audienceType === 'dynamic_algo' ||
                        campaignData?.audienceType === 'dynamic_rule') &&
                        campaignData?.selectedTab === 1)
                    }
                    backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                    borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                    color={
                      campaignData?.campaignFrequencyEnable ||
                      ((campaignData?.audienceType === 'dynamic_algo' ||
                        campaignData?.audienceType === 'dynamic_rule') &&
                        campaignData?.selectedTab === 1)
                        ? '#FFFFFF'
                        : '#8C8C8C'
                    }
                    size={30}
                    onChange={() => {
                      onChange(
                        'campaignFrequencyEnable',
                        !campaignData?.campaignFrequencyEnable
                      );
                      onChange('scheduleEnable', false);
                    }}
                  />
                </div>
                <GetString
                  text={
                    'Enable recurrence to auto-publish this campaign on selected dates.'
                  }
                  fontSize="14px"
                  fontColor="#8C8C8C"
                />
                {(campaignData?.campaignFrequencyEnable ||
                  ((campaignData?.audienceType === 'dynamic_algo' ||
                    campaignData?.audienceType === 'dynamic_rule') &&
                    campaignData?.selectedTab === 1)) && (
                  <>
                    {campaignData?.customerLevelCampaignFrequency ? (
                      <div
                        className="scheduler-tool-tip-info"
                        style={{
                          backgroundColor: '#FFEBC2',
                          ...globalStyles.mT8,
                        }}
                      >
                        <img
                          src={SHARED_SVGS.InfoIcon}
                          style={{
                            height: 16,
                            width: 16,
                            ...globalStyles.mR4,
                          }}
                        />

                        <GetString
                          text={
                            'Campaign starts date is scheduled in the customer level'
                          }
                          fontSize="12px"
                        />
                      </div>
                    ) : (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          width: '100%',
                          gap: 8,
                          ...globalStyles.mT10,
                        }}
                      >
                        <div style={{ width: '18%' }}>
                          <GetString text={'Start Date:'} fontSize="12px" />
                        </div>

                        <div style={{ width: '30%', ...globalStyles.mR10 }}>
                          <ZoDatePicker
                            label={''}
                            disablePast
                            error={false}
                            onChange={(val) => {
                              onChange('campaignFrequency', {
                                ...campaignData?.campaignFrequency,
                                startDate: val,
                              });
                            }}
                            isRequired={true}
                            title={''}
                            value={
                              campaignData?.campaignFrequency?.startDate ?? ''
                            }
                            placeholder="DD/MM/YYYY"
                            endAdornment={getImageIcon(
                              SHARED_SVGS.CalendarIcon,
                              '0px',
                              '15px'
                            )}
                            height={38}
                            inputFieldProps={{ padding: '8px 10px' }}
                            dateFeildStyleProps={{ padding: '8px 10px' }}
                          />
                        </div>
                        <div style={{ width: '30%' }}>
                          <ZoTimePicker
                            label=""
                            placeholder="HH:MM"
                            value={
                              campaignData?.campaignFrequency?.startTime ?? ''
                            }
                            onChange={(newValue) => {
                              onChange('campaignFrequency', {
                                ...campaignData?.campaignFrequency,
                                startTime: newValue,
                              });
                            }}
                            endAdornment={getImageIcon(
                              SHARED_SVGS.TimeIcon,
                              '0px'
                            )}
                            error={false}
                            inputFieldProps={{ padding: '8px 10px' }}
                          />
                        </div>
                      </div>
                    )}

                    <div
                      style={{
                        height: '1px',
                        width: '100%',
                        backgroundColor: '#D9D9D9',
                        ...globalStyles.mT10,
                      }}
                    />

                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                        width: '100%',
                        gap: 8,
                        ...globalStyles.mT10,
                      }}
                    >
                      <div style={{ width: '18%' }}>
                        <GetString text={'Repeat Every:'} fontSize="12px" />
                      </div>

                      <div style={{ width: '30%', ...globalStyles.mR10 }}>
                        <ZoInputText
                          name=""
                          value={
                            campaignData.campaignFrequency?.repeatFrequency
                          }
                          disabled={
                            (campaignData?.audienceType === 'dynamic_algo' ||
                              campaignData?.audienceType === 'dynamic_rule') &&
                            campaignData?.selectedTab === 1
                          }
                          inputFieldProps={{
                            name: '',
                            value:
                              campaignData.campaignFrequency?.repeatFrequency,
                            onChange: (e) =>
                              onChange('campaignFrequency', {
                                ...campaignData.campaignFrequency,
                                repeatFrequency: e?.target?.value?.toString(),
                              }),
                            type: 'number',
                          }}
                          min={1}
                          max={99}
                          maxLength={2}
                          placeholder=""
                          required={true}
                          onFocus={() => {}}
                          onBlur={() => {}}
                          customZoInputContainerTitle={{
                            paddingBottom: 2,
                            marginBottom: 2,
                            fontWeight: 500,
                            lineHeight: '20px',
                            fontFamily: 'Segoe-UI-SemiBold',
                          }}
                        />
                      </div>

                      <div style={{ width: '30%' }}>
                        <ZoSelect
                          title=""
                          value={campaignData?.campaignFrequency?.repeatType}
                          options={Object.values(RepeatTypeEnum).map(
                            (item) => ({
                              label: item,
                              value: item,
                            })
                          )}
                          disabled={
                            (campaignData?.audienceType === 'dynamic_algo' ||
                              campaignData?.audienceType === 'dynamic_rule') &&
                            campaignData?.selectedTab === 1
                          }
                          placeholder=""
                          onSelectValue={(selctedValue) => {
                            onChange('campaignFrequency', {
                              ...campaignData?.campaignFrequency,
                              repeatType: selctedValue,
                            });
                          }}
                          required={true}
                        />
                      </div>
                    </div>
                    {campaignData?.campaignFrequency?.repeatType ===
                      RepeatTypeEnum.WEEK && (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          ...globalStyles.mT4,
                          marginLeft: '19.6%',
                        }}
                      >
                        {FrequencyWeekDay?.map((item) => (
                          <GetString
                            text={item?.label}
                            fontSize="14px"
                            onClick={() => {
                              const isIncludes =
                                campaignData?.campaignFrequency?.weekDays?.includes(
                                  item?.value
                                );

                              const weekDays = isIncludes
                                ? campaignData?.campaignFrequency?.weekDays?.replace(
                                    item?.value,
                                    ''
                                  )
                                : campaignData?.campaignFrequency?.weekDays +
                                  item?.value;
                              onChange('campaignFrequency', {
                                ...campaignData?.campaignFrequency,
                                weekDays: weekDays ?? '',
                              });
                            }}
                            style={{
                              ...globalStyles.pT4,
                              borderRadius: '50px',
                              ...globalStyles.mR8,
                              height: '30px',
                              width: '30px',
                              boxSizing: 'border-box',
                              cursor: 'pointer',
                              textAlign: 'center',
                              backgroundColor:
                                campaignData?.campaignFrequency?.weekDays?.includes(
                                  item?.value
                                )
                                  ? '#32A7E8'
                                  : 'transparent',
                              ...(campaignData?.campaignFrequency?.weekDays?.includes(
                                item?.value
                              )
                                ? {}
                                : { border: '1px solid #D9D9D9' }),
                            }}
                            fontColor={
                              campaignData?.campaignFrequency?.weekDays?.includes(
                                item?.value
                              )
                                ? '#fff'
                                : '#000'
                            }
                          />
                        ))}
                      </div>
                    )}

                    {campaignData?.campaignFrequency?.repeatType ===
                      RepeatTypeEnum.MONTH && (
                      <>
                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                            width: '100%',
                            gap: 8,
                            ...globalStyles.mT10,
                          }}
                        >
                          <div
                            style={{
                              width: '18%',
                              gap: '12px',
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenter,
                            }}
                          >
                            <Radio
                              checked={
                                campaignData.campaignFrequency?.isTriggerOnDay
                              }
                              size="small"
                              value={
                                campaignData.campaignFrequency?.isTriggerOnDay
                              }
                              onChange={() =>
                                onChange('campaignFrequency', {
                                  ...campaignData.campaignFrequency,
                                  isTriggerOnDay: true,
                                  weekDays: '',
                                })
                              }
                              style={{
                                padding: '0px',
                                color: `${
                                  !campaignData.campaignFrequency
                                    ?.isTriggerOnDay
                                    ? '#758195'
                                    : '#32A7E8'
                                }`,
                              }}
                            />
                            <div
                              className="campaign-form-radio-text"
                              onClick={() =>
                                onChange('campaignFrequency', {
                                  ...campaignData.campaignFrequency,
                                  isTriggerOnDay: true,
                                  weekDays: '',
                                })
                              }
                            >
                              <GetString text="On Day" fontStyle="semibold" />
                            </div>
                          </div>

                          <div style={{ width: '30%' }}>
                            <ZoInputText
                              name=""
                              value={
                                campaignData.campaignFrequency?.triggerOnDay
                              }
                              inputFieldProps={{
                                name: '',
                                value:
                                  campaignData.campaignFrequency?.triggerOnDay,
                                onChange: (e) =>
                                  onChange('campaignFrequency', {
                                    ...campaignData.campaignFrequency,
                                    triggerOnDay: e?.target?.value?.toString(),
                                  }),
                                type: 'number',
                              }}
                              min={1}
                              max={99}
                              maxLength={2}
                              placeholder=""
                              required={true}
                              disabled={
                                !campaignData.campaignFrequency?.isTriggerOnDay
                              }
                              onFocus={() => {}}
                              onBlur={() => {}}
                              customZoInputContainerTitle={{
                                paddingBottom: 2,
                                marginBottom: 2,
                                fontWeight: 500,
                                lineHeight: '20px',
                                fontFamily: 'Segoe-UI-SemiBold',
                              }}
                            />
                          </div>
                        </div>

                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                            width: '100%',
                            gap: 8,
                            ...globalStyles.mT10,
                          }}
                        >
                          <div
                            style={{
                              width: '18%',
                              gap: '12px',
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenter,
                            }}
                          >
                            <Radio
                              checked={
                                !campaignData.campaignFrequency?.isTriggerOnDay
                              }
                              size="small"
                              value={
                                campaignData.campaignFrequency?.isTriggerOnDay
                              }
                              onChange={() =>
                                onChange('campaignFrequency', {
                                  ...campaignData.campaignFrequency,
                                  isTriggerOnDay: false,
                                  weekDays: 'Monday',
                                })
                              }
                              style={{
                                padding: '0px',
                                color: `${
                                  campaignData.campaignFrequency?.isTriggerOnDay
                                    ? '#758195'
                                    : '#32A7E8'
                                }`,
                              }}
                            />
                            <div
                              className="campaign-form-radio-text"
                              onClick={() => {
                                onChange('campaignFrequency', {
                                  ...campaignData.campaignFrequency,
                                  isTriggerOnDay: false,
                                  weekDays: 'Monday',
                                });
                              }}
                            >
                              <GetString text="On the" fontStyle="semibold" />
                            </div>
                          </div>

                          <div style={{ width: '30%', ...globalStyles.mR10 }}>
                            <ZoSelect
                              title=""
                              value={
                                campaignData?.campaignFrequency
                                  ?.triggerOnWeekDay
                              }
                              disabled={
                                campaignData?.campaignFrequency?.isTriggerOnDay
                              }
                              options={TriggerOnWeekDay}
                              placeholder=""
                              onSelectValue={(selctedValue) => {
                                onChange('campaignFrequency', {
                                  ...campaignData?.campaignFrequency,
                                  triggerOnWeekDay: selctedValue,
                                });
                              }}
                              required={true}
                            />
                          </div>
                          <div style={{ width: '30%' }}>
                            <ZoSelect
                              title=""
                              value={campaignData?.campaignFrequency?.weekDays}
                              options={FrequencyWeekDays}
                              placeholder=""
                              disabled={
                                campaignData?.campaignFrequency?.isTriggerOnDay
                              }
                              onSelectValue={(selctedValue) => {
                                onChange('campaignFrequency', {
                                  ...campaignData?.campaignFrequency,
                                  weekDays: selctedValue,
                                });
                              }}
                              required={true}
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div
                      style={{
                        height: '1px',
                        width: '100%',
                        backgroundColor: '#D9D9D9',
                        ...globalStyles.mT10,
                      }}
                    />
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                        width: '100%',
                        gap: 8,
                        ...globalStyles.mT10,
                        ...globalStyles.mB10,
                      }}
                    >
                      <div style={{ width: '18%' }}>
                        <GetString text={'End Date:'} fontSize="12px" />
                      </div>

                      <div style={{ width: '30%', ...globalStyles.mR10 }}>
                        <ZoDatePicker
                          title={''}
                          label={''}
                          disablePast
                          error={false}
                          onChange={(val) => {
                            onChange('campaignFrequency', {
                              ...campaignData?.campaignFrequency,
                              endDate: val,
                            });
                          }}
                          height={38}
                          isRequired={true}
                          value={campaignData?.campaignFrequency?.endDate ?? ''}
                          placeholder="DD/MM/YYYY"
                          endAdornment={getImageIcon(
                            SHARED_SVGS.CalendarIcon,
                            '0px',
                            '15px'
                          )}
                          inputFieldProps={{ padding: '8px 10px' }}
                          dateFeildStyleProps={{ padding: '8px 10px' }}
                        />
                      </div>
                    </div>

                    {campaignData?.campaignFrequency?.startDate &&
                      !_.isEmpty(
                        campaignData?.campaignFrequency?.startDate
                      ) && (
                        <div className="scheduler-tool-tip-info">
                          <img
                            src={SHARED_SVGS.InfoIcon}
                            style={{
                              height: 16,
                              width: 16,
                              ...globalStyles.mR4,
                            }}
                          />

                          <GetString
                            text={getCampaignFrequencyText()}
                            fontSize="12px"
                          />
                        </div>
                      )}
                  </>
                )}
              </div>
            </>
          )}

        <div className="campaign-preview-card">
          <div className="campaign-form-card-content">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text="Assign Team Member"
                fontSize="14px"
                fontStyle="semibold"
              />
              <GetString
                text="Optional"
                fontSize="12px"
                style={{
                  backgroundColor: '#F0F0F0',
                  borderRadius: 4,
                  padding: 4,
                  ...globalStyles.mT4,
                  ...globalStyles.mL4,
                }}
              />
            </div>

            <Switch
              value={campaignData?.teamMemberEnable}
              backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
              borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
              color={campaignData?.teamMemberEnable ? '#FFFFFF' : '#8C8C8C'}
              size={30}
              onChange={() => {
                onChange('teamMemberEnable', !campaignData?.teamMemberEnable);
              }}
            />
          </div>
          <GetString
            text={
              'Enable this to automatically assign a team member to new customers in this campaign.'
            }
            fontSize="14px"
            fontColor="#8C8C8C"
          />

          {campaignData?.teamMemberEnable && (
            <TeamMembers
              campaignData={campaignData}
              onChange={onChange}
              setOpenTeamMemberDrawer={setOpenTeamMemberDrawer}
              openTeamMemberDrawer={openTeamMemberDrawer}
            />
          )}
        </div>

        <div className="campaign-preview-card">
          <div className="campaign-form-card-content">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text="Assign Bot"
                fontSize="14px"
                fontStyle="semibold"
              />
              <GetString
                text="Optional"
                fontSize="12px"
                style={{
                  backgroundColor: '#F0F0F0',
                  borderRadius: 4,
                  padding: 4,
                  ...globalStyles.mT4,
                  ...globalStyles.mL4,
                }}
              />
            </div>

            <Switch
              value={campaignData?.botEnable}
              backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
              borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
              color={campaignData?.botEnable ? '#FFFFFF' : '#8C8C8C'}
              size={30}
              onChange={() => {
                onChange('botEnable', !campaignData?.botEnable);
              }}
            />
          </div>
          <GetString
            text={'Assign a bot and let it do the talking for your campaign.'}
            fontSize="14px"
            fontColor="#8C8C8C"
          />

          {campaignData?.botEnable && (
            <BotList campaignData={campaignData} onChange={onChange} />
          )}
        </div>
      </div>
    </div>
  );
};
