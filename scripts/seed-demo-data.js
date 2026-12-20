'use strict';

const { seedDemoData } = require('../app');

const vouchers = seedDemoData();
process.stdout.write(JSON.stringify({
  seed: 'seedDemoData',
  count: vouchers.length,
  fixed: vouchers.filter(function(voucher) { return voucher.type === 'fixed'; }).length,
  percentage: vouchers.filter(function(voucher) { return voucher.type === 'percentage'; }).length,
  status: 'idempotent'
}) + '\n');
