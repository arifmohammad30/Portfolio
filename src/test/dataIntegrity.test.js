import fs from 'node:fs';
import path from 'node:path';
import { heroData } from '../features/hero/api/heroData';
import { aboutData } from '../features/about/api/aboutData';
import { resumeData } from '../features/resume/data/resumeData';
import { milestonesData } from '../features/milestones/data/milestonesData';
import { artGalleryData, INSTAGRAM_URL } from '../features/art/data/artData';

describe('Portfolio data integrity', () => {
  it('has valid hero data without spelling typos', () => {
    expect(heroData.superTitle).toBeTruthy();
    expect(heroData.titleLine1).toBeTruthy();
    expect(heroData.titleLine2).toBeTruthy();
    expect(heroData.roles.join(' ')).not.toMatch(/potrait/i);
    expect(heroData.buttons.length).toBeGreaterThanOrEqual(2);
    expect(heroData.layers).toHaveLength(2);
  });

  it('has complete about capabilities and metrics', () => {
    expect(aboutData.personalAttributes).toHaveLength(3);
    expect(aboutData.capabilities).toHaveLength(3);
    expect(aboutData.metrics).toHaveLength(4);
    aboutData.capabilities.forEach((cap) => {
      expect(cap.id).toBeTruthy();
      expect(cap.title).toBeTruthy();
      expect(cap.details.length).toBeGreaterThan(0);
    });
  });

  it('has valid resume projects and every project image exists in public/', () => {
    expect(resumeData.profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(resumeData.projects.length).toBeGreaterThan(0);

    const projectIds = new Set();
    resumeData.projects.forEach((project) => {
      expect(projectIds.has(project.id)).toBe(false);
      projectIds.add(project.id);

      expect(project.githubUrl).toMatch(/^https:\/\//);
      expect(project.tech.length).toBeGreaterThan(0);

      const relImagePath = project.image.replace(/^\//, '');
      const fullImagePath = path.resolve(process.cwd(), 'public', relImagePath);
      expect(fs.existsSync(fullImagePath)).toBe(true);
    });
  });

  it('has valid milestone gallery entries and every photo exists in public/', () => {
    expect(milestonesData).toHaveLength(6);

    const ids = new Set();
    milestonesData.forEach((milestone) => {
      expect(ids.has(milestone.id)).toBe(false);
      ids.add(milestone.id);
      expect(milestone.title).toBeTruthy();
      expect(milestone.highlights.length).toBeGreaterThanOrEqual(2);
      expect(milestone.photos.length).toBeGreaterThan(0);

      milestone.photos.forEach((photo) => {
        expect(photo.caption).toBeTruthy();
        const relPhotoPath = photo.src.replace(/^\//, '');
        const fullPhotoPath = path.resolve(process.cwd(), 'public', relPhotoPath);
        expect(fs.existsSync(fullPhotoPath)).toBe(true);
      });
    });
  });

  it('has valid art gallery entries and every artwork exists in public/', () => {
    expect(artGalleryData).toHaveLength(21);
    expect(INSTAGRAM_URL).toContain('instagram.com/art_by_arif30');

    const ids = new Set();
    artGalleryData.forEach((art) => {
      expect(ids.has(art.id)).toBe(false);
      ids.add(art.id);
      expect(art.title).toBeTruthy();

      const relPath = art.src.replace(/^\//, '');
      const fullPath = path.resolve(process.cwd(), 'public', relPath);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  });
});
