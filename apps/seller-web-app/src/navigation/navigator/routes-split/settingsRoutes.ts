import { ALL_ROUTES } from '@zonofi/shared';
import {
  SentTeamInviteListLayout,
  SettingsLayout,
  ImportSettingsLayout,
  WhatsAppOnboardingScreen,
  WhatsappTemplateScreen,
  BankDetailsScreen,
  WhatsappTemplateManagerScreen,
  MessageBots,
  MessageBotsSetting,
  ZoFileManager,
  AiAgentScreen,
} from '../../../screens';
import { SalesTeamScreen } from '@zonofi/seller-components';

const settingsRoutes = [
  {
    value: ALL_ROUTES.FIRM_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.FIRM_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.CREDENTIALS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.CREDENTIALS.permissions,
  },
  {
    value: ALL_ROUTES.PAYMENTS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.PAYMENTS.permissions,
  },
  {
    value: ALL_ROUTES.NOTIFICATIONS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.NOTIFICATIONS.permissions,
  },
  {
    value: ALL_ROUTES.TEAM_INVITES_LIST.path,
    element: SentTeamInviteListLayout,
    permissions: ALL_ROUTES.TEAM_INVITES_LIST.permissions,
  },
  {
    value: ALL_ROUTES.SALES_TEAM_SCREEN.path,
    element: SalesTeamScreen,
    permissions: ALL_ROUTES.TEAM_INVITES_LIST.permissions,
  },
  {
    value: ALL_ROUTES.BULK_IMPORTS.path,
    element: ImportSettingsLayout,
    permissions: ALL_ROUTES.BULK_IMPORTS.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    element: WhatsAppOnboardingScreen,
    permissions: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT.permissions,
  },
  {
    value: ALL_ROUTES.MESSAGE_BOTS.path,
    element: MessageBots,
    permissions: ALL_ROUTES.MESSAGE_BOTS.permissions,
  },
  {
    value: ALL_ROUTES.MESSAGE_BOTS_SETTING.path,
    element: MessageBotsSetting,
    permissions: ALL_ROUTES.MESSAGE_BOTS_SETTING.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.path,
    element: WhatsappTemplateScreen,
    permissions: ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.FILE_MANAGER.path,
    element: ZoFileManager,
    permissions: ALL_ROUTES.FILE_MANAGER.permissions,
  },
  {
    value: ALL_ROUTES.BANK_DETAILS.path,
    element: BankDetailsScreen,
    permissions: ALL_ROUTES.BANK_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_TEMPLATE_MANAGER.path,
    element: WhatsappTemplateManagerScreen,
    permissions: ALL_ROUTES.WHATSAPP_TEMPLATE_MANAGER.permissions,
  },
];

export default settingsRoutes;
