import assert from 'node:assert/strict';
import test from 'node:test';
import { profileData } from '../src/data/profile.ts';
import { socialLinksData, contentConflictFlags } from '../src/data/social.ts';
import { projectsData, getProjectBySlug } from '../src/data/projects.ts';
import { additionalProjectsData } from '../src/data/labsAndExplorations.ts';
import { experienceData } from '../src/data/experience.ts';
import { educationData } from '../src/data/education.ts';
import { awardsData } from '../src/data/awards.ts';
import { certificationsData } from '../src/data/certifications.ts';
import {
  earnedCertificationsList,
  importedCredentialsList,
} from '../src/data/credentialsShowcase.ts';
import { skillGroupsData } from '../src/data/skills.ts';

test('profile data preserves authoritative identity and omits private info', () => {
  assert.equal(profileData.name, 'Andreas Priftis');
  assert.equal(profileData.monogram, 'AP');
  assert.equal(profileData.location, 'College Station, Texas, United States');
  assert.equal(profileData.email, 'andreaspriftisdev@gmail.com');
  assert.equal('phone' in profileData, false);
  assert.equal('workAuthorization' in profileData, false);
  assert.equal(profileData.assets.portrait.status, 'ready');
});

test('social links and conflict flags match authoritative records', () => {
  assert.equal(socialLinksData.length, 3);
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin');
  assert.equal(linkedin?.href, 'https://www.linkedin.com/in/andreas-priftis/');
  assert.ok(contentConflictFlags.length >= 6);
});

test('projects data exposes flagship case studies and 4 imported LinkedIn projects accurately', () => {
  assert.equal(projectsData.length, 2);
  const relaymark = getProjectBySlug('relaymark');
  const travelAgent = getProjectBySlug('ai-travel-agent');
  assert.ok(relaymark);
  assert.ok(travelAgent);
  assert.ok(relaymark.architectureNodes.length >= 5);
  assert.ok(travelAgent.architectureNodes.length >= 5);

  assert.equal(additionalProjectsData.length, 4);
  const withUrl = additionalProjectsData.filter((p) => p.url !== null);
  assert.equal(withUrl.length, 1);
  assert.equal(withUrl[0].url, 'https://ziphost.gr/');
});

test('all 33 imported credentials preserve exact dates, null issuers, and end-date rules', () => {
  assert.equal(importedCredentialsList.length, 33);
  const proctoredAws = importedCredentialsList.filter((c) => c.isProctoredVendorCertification);
  assert.equal(proctoredAws.length, 4);
  assert.equal(earnedCertificationsList.length, 4);

  const cloudOps = earnedCertificationsList.find((c) => c.id === 'aws-cloudops-assoc');
  assert.equal(cloudOps?.startedOn, 'Feb 2026');
  assert.equal(cloudOps?.finishedOn, 'Feb 2029');

  const others = earnedCertificationsList.filter((c) => c.id !== 'aws-cloudops-assoc');
  assert.ok(others.every((c) => c.finishedOn === null));

  const infocom = importedCredentialsList.find((c) => c.id === 'li-cert-infocom');
  assert.equal(infocom?.issuer, null);
  assert.ok(importedCredentialsList.every((c) => c.licenseNumber === null));
});

test('experience, volunteering, education, honors, certifications, and skills reconcile cleanly', () => {
  assert.equal(experienceData.length, 7);
  const embs = experienceData.find((r) => r.id === 'embs-lead-engineer');
  assert.equal(embs?.isVolunteer, true);
  assert.equal(embs?.isPrototype, true);
  const aiesec = experienceData.find((r) => r.id === 'aiesec-b2c-volunteer');
  assert.equal(aiesec?.isVolunteer, true);
  assert.equal(aiesec?.isSoftwareEngineeringEmployment, false);
  const trader = experienceData.find((r) => r.id === 'independent-trader');
  assert.equal(trader?.isSoftwareEngineeringEmployment, false);

  assert.equal(educationData.length, 3);
  const uchicago = educationData.find((e) => e.id === 'uchicago-ms');
  const unipi = educationData.find((e) => e.id === 'unipi-bs');
  const booth = educationData.find((e) => e.id === 'uchicago-booth-vc');
  assert.equal(uchicago?.coursework?.length, 9);
  assert.equal(unipi?.gpa, '8.52/10');
  assert.equal(unipi?.rank, '1st');
  assert.equal(unipi?.coursework?.length, 19);
  assert.equal(booth?.entryType, 'coursework');

  assert.equal(awardsData.length, 2);
  assert.equal(awardsData[0].issuedOn, 'Jun 2021');
  assert.equal(awardsData[1].issuedOn, 'Nov 2023');
  assert.equal(awardsData[1].externalUrl, 'https://2023.igem.wiki/athens/');

  assert.equal(certificationsData.length, 6);
  assert.equal(skillGroupsData.length, 5);
});
