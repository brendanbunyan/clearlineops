#!/usr/bin/env node
/**
 * Syncs app versions and Play links from apps.json into static HTML pages
 * (index.html, health.html, catalog.html, apps.html).
 *
 * Usage:
 *   node scripts/sync-apps.mjs
 *   node scripts/sync-apps.mjs --package app.clearlineops.labs --version v1.4.0
 *   node scripts/sync-apps.mjs --package app.clearlineops.labs --version v1.4.0 --stage "Google Play" --url "https://play.google.com/store/apps/details?id=app.clearlineops.labs"
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(ROOT, "apps.json");
const TARGET_PAGES = ["index.html", "health.html", "catalog.html", "apps.html"];

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--") && i + 1 < argv.length) {
      args[argv[i].slice(2)] = argv[++i];
    }
  }
  return args;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeVersion(v) {
  const trimmed = String(v || "").trim();
  if (!trimmed) return "";
  return trimmed.startsWith("v") ? trimmed : `v${trimmed}`;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

  if (!Array.isArray(manifest.apps) || manifest.apps.length === 0) {
    throw new Error("apps.json must contain a non-empty apps array.");
  }

  let manifestChanged = false;

  if (args.package) {
    const app = manifest.apps.find(
      (a) => a.package === args.package || a.id === args.package
    );
    if (!app) {
      throw new Error(`App not found in apps.json: ${args.package}`);
    }
    if (args.version) {
      const nextVer = normalizeVersion(args.version);
      if (app.version !== nextVer) {
        console.log(`Updating ${app.name} version: ${app.version} -> ${nextVer}`);
        app.version = nextVer;
        manifestChanged = true;
      }
    }
    if (args.url) {
      if (app.activeUrl !== args.url) {
        console.log(`Updating ${app.name} activeUrl -> ${args.url}`);
        app.activeUrl = args.url;
        manifestChanged = true;
      }
    }
    if (args.stage) {
      if (app.stage !== args.stage) {
        console.log(`Updating ${app.name} stage: ${app.stage} -> ${args.stage}`);
        app.stage = args.stage;
        manifestChanged = true;
      }
    }
    if (manifestChanged) {
      manifest.updatedAt = new Date().toISOString().slice(0, 10);
      fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
    }
  }

  let updatedPages = 0;

  for (const rel of TARGET_PAGES) {
    const filePath = path.join(ROOT, rel);
    if (!fs.existsSync(filePath)) continue;
    let html = fs.readFileSync(filePath, "utf8");
    const orig = html;

    for (const app of manifest.apps) {
      const pkgEsc = app.package.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      // Sync version badges: <span ... data-app-version="app.clearlineops.labs">v1.3.2</span>
      const verRe = new RegExp(
        `(<[^>]+data-app-version="${pkgEsc}"[^>]*>)([^<]*)(</[^>]+>)`,
        "g"
      );
      html = html.replace(verRe, `$1${escapeHtml(app.version)}$3`);

      // Sync stage badges: <span ... data-app-stage="app.clearlineops.labs">Closed Beta</span>
      const stageRe = new RegExp(
        `(<[^>]+data-app-stage="${pkgEsc}"[^>]*>)([^<]*)(</[^>]+>)`,
        "g"
      );
      html = html.replace(stageRe, `$1${escapeHtml(app.stage)}$3`);

      // Sync CTA hrefs: <a ... data-app-link="app.clearlineops.labs" ... href="...">
      const hrefAfterRe = new RegExp(
        `(<a\\b[^>]*data-app-link="${pkgEsc}"[^>]*\\bhref=")([^"]*)(")`,
        "g"
      );
      html = html.replace(hrefAfterRe, `$1${escapeHtml(app.activeUrl || app.testingUrl)}$3`);

      const hrefBeforeRe = new RegExp(
        `(<a\\b[^>]*\\bhref=")([^"]*)("[^>]*data-app-link="${pkgEsc}")`,
        "g"
      );
      html = html.replace(hrefBeforeRe, `$1${escapeHtml(app.activeUrl || app.testingUrl)}$3`);
    }

    if (html !== orig) {
      fs.writeFileSync(filePath, html, "utf8");
      updatedPages++;
      console.log(`Synced ${rel}`);
    }
  }

  console.log(
    `apps.json sync complete (${manifest.apps.length} apps verified, ${updatedPages} HTML file(s) updated).`
  );
}

main();
