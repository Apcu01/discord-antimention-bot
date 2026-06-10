'use strict';

require('dotenv').config();

const { Events } = require('discord.js');
const { createClient } = require('./src/client');
const { loadEvents } = require('./src/handlers/events');

const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) {
  console.error('DISCORD_TOKEN bulunamadı. Lütfen .env dosyasına token ekleyin.');
  process.exit(1);
}

const client = createClient();

loadEvents(client);

process.on('unhandledRejection', (err) => console.error('İşlenmeyen hata:', err));
client.on(Events.Error, (err) => console.error('Client hatası:', err));

client.login(TOKEN);
