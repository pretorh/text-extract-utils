import { describe, it } from 'mocha';
import { expect } from 'chai';
import { generateCsv } from '../src';

describe('generateCsv', () => {
  it('writes each extracted line as a single field, including blank lines', () => {
    expect(generateCsv(['a,b', '', 'c'])).to.equal('"a,b"\n\nc\n');
  });

  it('escapes quotes and embedded newlines in rows without adding a header', () => {
    expect(generateCsv([['"quote"', 'two\nlines'], ['å', 0]]))
      .to.equal('"""quote""","two\nlines"\nå,0\n');
  });

  it('keeps all object keys in first-seen order and aligns missing fields', () => {
    const rows = [{ city: 'Lima', count: 0 }, { count: 2, note: 'x,y' }];
    expect(generateCsv(rows)).to.equal('city,count,note\nLima,0,\n,2,"x,y"\n');
  });

  it('returns an empty string for no data', () => {
    expect(generateCsv([])).to.equal('');
  });
});
