'use strict';

const { Events } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`✅ ${client.user.tag} olarak giriş yapıldı.`);
    console.log('🛡️ Anti-Mention sistemi aktif.');
  },
};
