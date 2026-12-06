"use strict";
// Replaces jsbarcode/bin/barcodes/index.js at build time so only the formats
// Trolley supports are bundled (see build.mjs).
Object.defineProperty(exports, "__esModule", { value: true });
var CODE39 = require("jsbarcode/bin/barcodes/CODE39/");
var CODE128 = require("jsbarcode/bin/barcodes/CODE128/");
var EAN_UPC = require("jsbarcode/bin/barcodes/EAN_UPC/");
exports.default = {
  CODE39: CODE39.CODE39,
  CODE128: CODE128.CODE128,
  EAN13: EAN_UPC.EAN13,
  EAN8: EAN_UPC.EAN8,
  UPC: EAN_UPC.UPC,
};
