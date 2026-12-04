import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  brandAssetsRegistry,
  getManualUploadRequiredAssets,
  getVerifiedBrandAssets,
  resolveBrandAsset,
} from '../src/data/brand-assets.ts';

const rootDir = path.resolve(import.meta.dirname, '..');
const publicDir = path.join(rootDir, 'public');
const brandsDir = path.join(publicDir, 'brands');

function collectFilesRecursive(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

test('every verified brand asset points to a real, non-empty file in public/brands', () => {
  const verified = getVerifiedBrandAssets();
  assert.ok(verified.length >= 60);

  for (const entry of verified) {
    assert.ok(entry.localPath, `Verified asset ${entry.id} must define localPath`);
    const absLocal = path.join(publicDir, entry.localPath.replace(/^\//, ''));
    assert.ok(fs.existsSync(absLocal), `Missing localPath file for ${entry.id}: ${absLocal}`);
    assert.ok(fs.statSync(absLocal).size > 100, `Empty asset file for ${entry.id}: ${absLocal}`);

    if (entry.lightThemeSrc) {
      const absLight = path.join(publicDir, entry.lightThemeSrc.replace(/^\//, ''));
      assert.ok(fs.existsSync(absLight), `Missing lightThemeSrc for ${entry.id}: ${absLight}`);
      assert.ok(fs.statSync(absLight).size > 100, `Empty lightThemeSrc for ${entry.id}: ${absLight}`);
    }
  }
});

test('every file inside public/brands is actively referenced in brandAssetsRegistry', () => {
  const referenced = new Set<string>();
  for (const entry of brandAssetsRegistry) {
    if (entry.localPath) {
      referenced.add(path.join(publicDir, entry.localPath.replace(/^\//, '')));
    }
    if (entry.lightThemeSrc) {
      referenced.add(path.join(publicDir, entry.lightThemeSrc.replace(/^\//, '')));
    }
  }

  const diskFiles = collectFilesRecursive(brandsDir);
  for (const file of diskFiles) {
    assert.ok(
      referenced.has(file),
      `Unreferenced file in public/brands: ${path.relative(rootDir, file)}`
    );
  }
});

test('all SVG files in public/brands are free of executable scripts or foreignObject payloads', () => {
  const svgFiles = collectFilesRecursive(brandsDir).filter((file) =>
    file.toLowerCase().endsWith('.svg')
  );
  assert.ok(svgFiles.length >= 40);

  const dangerousPattern = /<script|<foreignObject|javascript:|on(?:load|error|click|mouseover)=/i;
  for (const file of svgFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(content.includes('<svg'), `Invalid SVG header in ${path.relative(rootDir, file)}`);
    assert.equal(
      dangerousPattern.test(content),
      false,
      `Potentially unsafe SVG construct detected in ${path.relative(rootDir, file)}`
    );
  }
});

test('resolveBrandAsset maps key technologies, universities, organizations, and AWS badges accurately', () => {
  assert.equal(resolveBrandAsset('AWS')?.id, 'aws');
  assert.equal(resolveBrandAsset('Next.js 14')?.id, 'nextjs');
  assert.equal(resolveBrandAsset('Postgres')?.id, 'postgresql');
  assert.equal(resolveBrandAsset('MCP')?.id, 'mcp');
  assert.equal(resolveBrandAsset('GitHub Copilot')?.id, 'github-copilot');
  assert.equal(resolveBrandAsset('Plaid Link')?.id, 'plaid');

  // Booth check must precede generic University of Chicago substring match
  assert.equal(resolveBrandAsset('University of Chicago')?.id, 'uchicago');
  assert.equal(
    resolveBrandAsset('The University of Chicago Booth School of Business')?.id,
    'chicago-booth'
  );
  assert.equal(resolveBrandAsset('University of Piraeus')?.id, 'unipi');
  assert.equal(resolveBrandAsset('University of Michigan')?.id, 'umich');

  // Organizations and community programs
  assert.equal(resolveBrandAsset('Cognity S.A.')?.id, 'cognity');
  assert.equal(resolveBrandAsset('EMBS Student Healthcare Engineering Project')?.id, 'ieee-embs');
  assert.equal(resolveBrandAsset('iGEM Athens')?.id, 'igem');
  assert.equal(resolveBrandAsset('AIESEC')?.id, 'aiesec');
  assert.equal(resolveBrandAsset('Anthropic Academy')?.id, 'anthropic');
  assert.equal(resolveBrandAsset('KodeKloud')?.id, 'kodekloud');

  // Earned certifications and knowledge badges
  assert.equal(
    resolveBrandAsset('AWS Certified Solutions Architect – Professional')?.id,
    'aws-sa-pro'
  );
  assert.equal(
    resolveBrandAsset('AWS Certified CloudOps Engineer – Associate')?.id,
    'aws-cloudops-assoc'
  );
  assert.equal(
    resolveBrandAsset('AWS Certified Developer – Associate')?.id,
    'aws-dev-assoc'
  );
  assert.equal(
    resolveBrandAsset('AWS Certified Solutions Architect – Associate')?.id,
    'aws-sa-assoc'
  );
  assert.equal(
    resolveBrandAsset('Architecting Knowledge Badge Assessment')?.id,
    'aws-badge-architecting'
  );
  assert.equal(
    resolveBrandAsset('Compute Knowledge Badge Assessment')?.id,
    'aws-badge-compute'
  );
  assert.equal(
    resolveBrandAsset('AWS Cloud Quest: Cloud Practitioner')?.id,
    'aws-cloud-quest'
  );
});

test('manual-upload-required entries use clean fallbacks with zero fabricated paths', () => {
  const manualEntries = getManualUploadRequiredAssets();
  assert.ok(manualEntries.length >= 10);

  for (const entry of manualEntries) {
    assert.equal(entry.localPath, null, `Manual entry ${entry.id} must have localPath === null`);
    assert.ok(
      entry.fallback === 'monogram' || entry.fallback === 'neutral-icon',
      `Manual entry ${entry.id} must specify monogram or neutral-icon fallback`
    );
    if (entry.fallback === 'monogram') {
      assert.ok(
        entry.monogramText && entry.monogramText.length > 0,
        `Manual monogram entry ${entry.id} must define monogramText`
      );
    }
  }
});
