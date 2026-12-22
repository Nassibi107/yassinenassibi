import { afterEach, describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { cv, work } from '../data';
import { Contact } from './Contact';
import { Work } from './Work';

const original = { cv: cv.url, project: work.projects[0]!.url };

afterEach(() => {
  cv.url = original.cv;
  work.projects[0]!.url = original.project;
});

describe('optional links', () => {
  it('show nothing while empty', () => {
    expect(renderToString(<Work />)).not.toContain(work.linkLabel);
    expect(renderToString(<Contact />)).not.toContain(cv.label);
  });

  it('appear once a url is set', () => {
    work.projects[0]!.url = 'https://example.com/jooga';
    cv.url = './cv.pdf';
    expect(renderToString(<Work />)).toContain('href="https://example.com/jooga"');
    expect(renderToString(<Contact />)).toMatch(/href="\.\/cv\.pdf" download=""/);
  });
});
