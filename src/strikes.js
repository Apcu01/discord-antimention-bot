'use strict';

const { Collection } = require('discord.js');
const config = require('./config');

// userId -> { count, timer }
const userStrikes = new Collection();

function add(userId) {
  const existing = userStrikes.get(userId);
  const count = (existing?.count || 0) + 1;

  if (existing?.timer) clearTimeout(existing.timer);

  let timer = null;
  const resetMin = Number(config.get().strike_reset_minutes) || 0;
  if (resetMin > 0) {
    timer = setTimeout(() => userStrikes.delete(userId), resetMin * 60 * 1000);
    if (typeof timer.unref === 'function') timer.unref();
  }

  userStrikes.set(userId, { count, timer });
  return count;
}

function clear(userId) {
  const existing = userStrikes.get(userId);
  if (existing?.timer) clearTimeout(existing.timer);
  userStrikes.delete(userId);
}

module.exports = { add, clear };
