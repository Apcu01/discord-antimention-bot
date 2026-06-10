'use strict';

const { Events, PermissionsBitField } = require('discord.js');
const config = require('../config');
const strikes = require('../strikes');
const { detectInfraction, isWhitelistedChannel } = require('../detector');
const { logInfraction } = require('../logger');

module.exports = {
  name: Events.MessageCreate,
  once: false,
  async execute(message) {
    if (message.author.bot || !message.guild || !message.member) return;

    const cfg = config.get();
    if (!cfg.enabled) return;

    const sets = config.getSets();
    if (sets.protectedRoles.size === 0) return;

    if (isWhitelistedChannel(message.channel, sets.whitelistChannels, sets.whitelistCategories)) {
      return;
    }

    const member = message.member;

    if (cfg.ignore_admins && member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      return;
    }

    const ignoreProtected = cfg.ignore_protected_members;
    for (const roleId of member.roles.cache.keys()) {
      if (sets.exemptRoles.has(roleId) || (ignoreProtected && sets.protectedRoles.has(roleId))) {
        return;
      }
    }

    if (!detectInfraction(message, sets.protectedRoles)) return;

    try {
      if (cfg.delete_message !== false && message.deletable) {
        await message.delete().catch(() => {});
      }

      const userId = message.author.id;
      const count = strikes.add(userId);
      const threshold = Number(cfg.strikes_before_timeout) || 2;

      if (count < threshold) {
        const warnText = cfg.warning_message || '⚠️ Lütfen yetkilileri etiketlemekten kaçının!';
        const warnMsg = await message.channel.send(`${message.author}, ${warnText}`).catch(() => null);

        const deleteAfter = Number(cfg.warning_delete_after) || 0;
        if (warnMsg && deleteAfter > 0) {
          setTimeout(() => warnMsg.delete().catch(() => {}), deleteAfter * 1000);
        }

        await logInfraction(message, `Uyarı (${count}/${threshold})`);
      } else {
        const duration = Number(cfg.timeout_duration) || 30;
        const reason = cfg.timeout_reason || 'Anti-Mention Sistemi';

        if (member.moderatable) {
          await member.timeout(duration * 60 * 1000, reason);
          await message.channel
            .send(`🤐 ${message.author} adlı kullanıcı, uyarıya rağmen korumalı rolleri etiketlediği için **${duration} dakika** susturuldu.`)
            .catch(() => {});

          await logInfraction(message, `Timeout — ${duration} dk`);
          strikes.clear(userId);
        } else {
          await message.channel
            .send(`⚠️ ${message.author} adlı kullanıcıyı susturmaya çalıştım ancak yetkim yetersiz!`)
            .catch(() => {});
          await logInfraction(message, 'Timeout başarısız (yetki yetersiz)');
        }
      }
    } catch (error) {
      console.error('Anti-Mention sistemi hatası:', error);
    }
  },
};
