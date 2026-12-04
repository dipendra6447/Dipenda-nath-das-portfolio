import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NEUTRAL_TILT,
  computeScrollDepthState,
  computeScrollProgress,
  computeTiltTransform,
} from './tiltMath';
import { filterProjects, getCategoryCounts } from './projectFilter';
import { escapeHtml, generateStandalonePortfolioHtml } from './exportPortfolioHtml';
import { PROJECTS, PROFILE } from '../data/portfolio';

test('computeTiltTransform produces centered neutral angles at card center', () => {
  const result = computeTiltTransform({
    clientX: 200,
    clientY: 150,
    rect: { left: 100, top: 50, width: 200, height: 200 },
    maxTiltDeg: 10,
  });

  assert.equal(result.rotateX, 0);
  assert.equal(result.rotateY, 0);
  assert.equal(result.glareX, 50);
  assert.equal(result.glareY, 50);
});

test('computeTiltTransform clamps extreme pointer coordinates and respects reduced motion', () => {
  const topRight = computeTiltTransform({
    clientX: 9999,
    clientY: -500,
    rect: { left: 0, top: 0, width: 200, height: 200 },
    maxTiltDeg: 12,
  });

  assert.equal(topRight.rotateY, 12);
  assert.equal(topRight.rotateX, 12);
  assert.equal(topRight.glareX, 100);
  assert.equal(topRight.glareY, 0);

  const reduced = computeTiltTransform({
    clientX: 180,
    clientY: 20,
    rect: { left: 0, top: 0, width: 200, height: 200 },
    reducedMotion: true,
  });

  assert.deepEqual(reduced, NEUTRAL_TILT);
});

test('computeScrollProgress and computeScrollDepthState clamp bounds safely', () => {
  assert.equal(computeScrollProgress(0, 1000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(5000, 2000, 1000), 1);
  assert.equal(computeScrollProgress(-100, 2000, 1000), 0);

  const mid = computeScrollDepthState(0.5);
  assert.equal(mid.translateY, -18);
  assert.equal(mid.rotateX, 3);
  assert.equal(mid.depthZ, 140);

  const reduced = computeScrollDepthState(0.8, true);
  assert.deepEqual(reduced, { translateY: 0, rotateX: 0, depthZ: 0 });
});

test('project filtering and category counts match resume projects accurately', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.equal(counts.All, 5);
  assert.equal(counts.Fintech, 1);
  assert.equal(counts.EdTech, 2);
  assert.equal(counts['Web App'], 2);

  assert.equal(filterProjects(PROJECTS, 'All').length, 5);
  assert.deepEqual(
    filterProjects(PROJECTS, 'EdTech').map((p) => p.id),
    ['elearnmarkets-lms', 'cs-smart'],
  );
  assert.deepEqual(
    filterProjects(PROJECTS, 'Fintech').map((p) => p.id),
    ['stockedge-fintech'],
  );
});

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml('<script>"alert&\'1\'"</script>'),
    '&lt;script&gt;&quot;alert&amp;&#39;1&#39;&quot;&lt;/script&gt;',
  );
});

test('generateStandalonePortfolioHtml embeds all resume projects, contact details, and 3D scripts', () => {
  const html = generateStandalonePortfolioHtml();

  assert.ok(html.startsWith('<!DOCTYPE html>'));
  assert.ok(html.includes(PROFILE.name));
  assert.ok(html.includes(PROFILE.email));
  assert.ok(html.includes('https://stockedge.com'));
  assert.ok(html.includes('https://www.elearnmarkets.com/'));
  assert.ok(html.includes('https://cs-smart.vercel.app/'));
  assert.ok(html.includes('https://job-nest-mauve.vercel.app/'));
  assert.ok(html.includes('https://real-estate-three-lac.vercel.app/'));
  assert.ok(html.includes('perspective(1100px)'));
  assert.ok(html.includes('id="bg-3d"'));
});
