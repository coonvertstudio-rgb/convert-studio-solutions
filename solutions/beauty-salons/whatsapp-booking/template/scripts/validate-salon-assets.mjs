#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";

const manifestPath = process.argv[2];
if (!manifestPath) {
  console.error("Usage: node scripts/validate-salon-assets.mjs <path-to-assets-manifest.json>");
  process.exit(2);
}
const absoluteManifestPath = resolve(process.cwd(), manifestPath);
if (!existsSync(absoluteManifestPath)) {
  console.error(`Manifest not found: ${absoluteManifestPath}`);
  process.exit(2);
}
let manifest;
try {
  manifest = JSON.parse(readFileSync(absoluteManifestPath, "utf8"));
} catch (error) {
  console.error("Could not parse assets manifest:", error.message);
  process.exit(2);
}
const errors = [];
const assets = manifest.assets;
if (!Array.isArray(assets) || assets.length < 6 || assets.length > 8) {
  errors.push("A preview must contain 6–8 cards; the complete standard offer contains 8.");
}
if (manifest.authorization?.status !== "approved") {
  errors.push("Salon-level permission must be approved before using these assets.");
}
const manifestDir = dirname(absoluteManifestPath);
const cardIds = new Set();
for (const [index, asset] of (assets ?? []).entries()) {
  const slot = asset.slot ?? index + 1;
  if (asset.id && cardIds.has(asset.id)) errors.push(`Slot ${slot}: duplicate card id ${asset.id}.`);
  if (asset.id) cardIds.add(asset.id);
  if (asset.permissionStatus !== "approved") errors.push(`Slot ${slot}: image permission is not approved.`);
  if (!asset.localFile) errors.push(`Slot ${slot}: localFile is missing.`);
  else {
    const filePath = isAbsolute(asset.localFile) ? asset.localFile : resolve(manifestDir, asset.localFile);
    if (!existsSync(filePath)) errors.push(`Slot ${slot}: file not found: ${asset.localFile}`);
  }
  if (!asset.altText?.trim()) errors.push(`Slot ${slot}: altText is required.`);
  if (!asset.serviceName?.trim()) errors.push(`Slot ${slot}: card title/work name is required.`);
}
if (errors.length) {
  console.error("Salon asset validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Salon assets validated: ${assets.length} approved portfolio cards found.`);
