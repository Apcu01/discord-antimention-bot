'use strict';

const { EmbedBuilder } = require('discord.js');
const config = require('./config');

async function logInfraction(message, actionText) {
  const channelId = config.get().log_channel;
  if (!channelId) return;

  try {
    const channel = await message.client.channels.fetch(channelId).catch(() => null);
    if (!channel || !channel.isTextBased()) return;

    const embed = new EmbedBuilder()
      .setColor(0xed4245)
      .setTitle('🛡️ Anti-Mention İhlali')
      .addFields(
        { name: 'Kullanıcı', value: `${message.author} (\`${message.author.id}\`)` },
        { name: 'Kanal', value: `${message.channel}`, inline: true },
        { name: 'İşlem', value: actionText, inline: true },
        { name: 'Mesaj İçeriği', value: message.content?.slice(0, 1000) || '*içerik yok*' }
      )
      .setTimestamp();

    await channel.send({ embeds: [embed] });
  } catch (err) {
    console.error('Log gönderilemedi:', err.message);
  }
}

module.exports = { logInfraction };
