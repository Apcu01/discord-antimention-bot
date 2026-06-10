'use strict';

const fs = require('node:fs');
const path = require('node:path');
const YAML = require('yaml');

const CONFIG_PATH = path.join(__dirname, '..', 'config.yml');

let config = {};

let sets = {
  protectedRoles: new Set(),
  exemptRoles: new Set(),
  whitelistChannels: new Set(),
  whitelistCategories: new Set(),
};

function rebuildSets() {
  sets = {
    protectedRoles: new Set(config.protected_roles || []),
    exemptRoles: new Set(config.exempt_roles || []),
    whitelistChannels: new Set(config.whitelist_channels || []),
    whitelistCategories: new Set(config.whitelist_categories || []),
  };
}

function load() {
  const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
  config = YAML.parse(raw) || {};
  rebuildSets();
  return config;
}

try {
  load();
} catch (err) {
  console.error('❌ config.yml okunamadı:', err.message);
  process.exit(1);
}

fs.watchFile(CONFIG_PATH, { interval: 2000 }, () => {
  try {
    load();
    console.log('♻️  config.yml yeniden yüklendi.');
  } catch (err) {
    console.error('config yeniden yüklenemedi:', err.message);
  }
});

function get() {
  return config;
}

function getSets() {
  return sets;
}

module.exports = { get, getSets, CONFIG_PATH };
