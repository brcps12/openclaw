import type { ChannelGroupContext } from "openclaw/plugin-sdk";
import { resolveMattermostAccount } from "./mattermost/accounts.js";

export function resolveMattermostGroupRequireMention(
  params: ChannelGroupContext,
): boolean | undefined {
  const account = resolveMattermostAccount({
    cfg: params.cfg,
    accountId: params.accountId,
  });

  // Per-channel chatmode override: groups[groupId] takes precedence over account-level
  const channelOverride = params.groupId ? account.config.groups?.[params.groupId] : undefined;
  const effectiveChatmode = channelOverride?.chatmode ?? account.chatmode;

  if (effectiveChatmode === "oncall") {
    return true;
  }
  if (effectiveChatmode === "onmessage") {
    return false;
  }
  if (effectiveChatmode === "onchar") {
    return true;
  }

  if (typeof account.requireMention === "boolean") {
    return account.requireMention;
  }
  return true;
}
