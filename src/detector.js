'use strict';

function detectInfraction(message, protectedRoleSet) {
  if (message.mentions.roles.some((role) => protectedRoleSet.has(role.id))) {
    return true;
  }

  const mentionedMembers = message.mentions.members;
  if (mentionedMembers && mentionedMembers.size > 0) {
    return mentionedMembers.some((member) =>
      member.roles.cache.some((role) => protectedRoleSet.has(role.id))
    );
  }

  return false;
}

function isWhitelistedChannel(channel, channelSet, categorySet) {
  if (channelSet.size === 0 && categorySet.size === 0) return false;

  if (channelSet.has(channel.id)) return true;

  const isThread = typeof channel.isThread === 'function' && channel.isThread();

  if (isThread && channel.parentId && channelSet.has(channel.parentId)) {
    return true;
  }

  const categoryId = isThread ? channel.parent?.parentId ?? null : channel.parentId;
  if (categoryId && categorySet.has(categoryId)) return true;

  return false;
}

module.exports = { detectInfraction, isWhitelistedChannel };
