'use client';
import * as Examples from '../examples';
import * as Example_app_shell from '../examples/app-shell';
import * as Example_beta from '../examples/beta';
import * as Example_characters from '../examples/characters';
import * as Example_chart from '../examples/chart';
import * as Example_chat from '../examples/chat';
import * as Example_chat_document_viewer from '../examples/chat-document-viewer';
import * as Example_chat_history_item from '../examples/chat-history-item';
import * as Example_chat_plan_usage from '../examples/chat-plan-usage';
import * as Example_chat_rail_item from '../examples/chat-rail-item';
import * as Example_chat_sidebar from '../examples/chat-sidebar';
import * as Example_chat_sidebar_section from '../examples/chat-sidebar-section';
import * as Example_chat_tool_item from '../examples/chat-tool-item';
import * as Example_conversation_composer from '../examples/conversation-composer';
import * as Example_conversation_response from '../examples/conversation-response';
import * as Example_floating_actions from '../examples/floating-actions';
import * as Example_snackbar from '../examples/snackbar';
import * as Example_toast from '../examples/toast';
import * as Example_user_message from '../examples/user-message';
import type { ComponentType } from 'react';
export const examples: Record<string, ComponentType> = {
  "app-shell": Example_app_shell.AppShellExample,
  "avatar": Examples.AvatarExample,
  "avatar-group": Examples.AvatarGroupExample,
  "badge": Examples.BadgeExample,
  "beta": Example_beta.BetaExample,
  "breadcrumb": Examples.BreadcrumbExample,
  "breadcrumb-item": Examples.BreadcrumbItemExample,
  "buttons": Examples.ButtonsExample,
  "characters": Example_characters.CharactersExample,
  "chart": Example_chart.ChartExample,
  "chat": Example_chat.ChatExample,
  "chat-document-viewer": Example_chat_document_viewer.ChatDocumentViewerExample,
  "chat-history-item": Example_chat_history_item.ChatHistoryItemExample,
  "chat-plan-usage": Example_chat_plan_usage.ChatPlanUsageExample,
  "chat-rail-item": Example_chat_rail_item.ChatRailItemExample,
  "chat-sidebar": Example_chat_sidebar.ChatSidebarExample,
  "chat-sidebar-section": Example_chat_sidebar_section.ChatSidebarSectionExample,
  "chat-tool-item": Example_chat_tool_item.ChatToolItemExample,
  "checkbox": Examples.CheckboxExample,
  "chip": Examples.ChipExample,
  "company-selector": Examples.CompanySelectorExample,
  "conversation-composer": Example_conversation_composer.ConversationComposerExample,
  "conversation-response": Example_conversation_response.ConversationResponseExample,
  "dot": Examples.DotExample,
  "dropdown-item": Examples.DropdownItemExample,
  "dropdown-menu": Examples.DropdownMenuExample,
  "file-upload": Examples.FileUploadExample,
  "floating-actions": Example_floating_actions.FloatingActionsExample,
  "header": Examples.HeaderExample,
  "header-actions": Examples.HeaderActionsExample,
  "icon-button": Examples.IconButtonExample,
  "inline-notification": Examples.InlineNotificationExample,
  "input": Examples.InputExample,
  "linear-progress": Examples.LinearProgressExample,
  "loader": Examples.LoaderExample,
  "menu-item": Examples.MenuItemExample,
  "pagination": Examples.PaginationExample,
  "pagination-item": Examples.PaginationItemExample,
  "radio": Examples.RadioExample,
  "radio-group": Examples.RadioGroupExample,
  "search": Examples.SearchExample,
  "section-header": Examples.SectionHeaderExample,
  "sidebar": Examples.SidebarExample,
  "snackbar": Example_snackbar.SnackbarExample,
  "stepper": Examples.StepperExample,
  "tab": Examples.TabExample,
  "table": Examples.TableExample,
  "table-cell": Examples.TableCellExample,
  "tabs": Examples.TabsExample,
  "text-area": Examples.TextAreaExample,
  "toast": Example_toast.ToastExample,
  "toggle": Examples.ToggleExample,
  "tooltip": Examples.TooltipExample,
  "top-bar": Examples.TopBarExample,
  "user-message": Example_user_message.UserMessageExample,
  "user-selector": Examples.UserSelectorExample,
};
