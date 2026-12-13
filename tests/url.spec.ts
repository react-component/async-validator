import Schema from '../src';

describe('url', () => {
  it('works for empty string', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: '',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('works for ip url', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://10.218.136.29/talent-tree/src/index.html',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it.each([
    'http://[::1]:8080/',
    'http://[fe80::1]:8/',
    'http://example.com:8/',
    'http://example.com:65535/',
    'http://example.xn--p1ai/',
    'https://xn--bcher-kva.example/',
    '//example.xn--p1ai/',
    'www.example.xn--p1ai/',
    'https://example.com/path.xn--a/',
    'http://example.рф/',
  ])('accepts URL %s', async v => {
    const schema = new Schema({ v: { type: 'url' } });
    await expect(schema.validate({ v })).resolves.toEqual({ v });
  });

  it.each([
    'http://::1/',
    'http://fe80::1%eth0/',
    'http://[fe80::1%eth0]/',
    'http://[fe80::1%25eth0]:8/',
    'http://[fe80::1%25eth%2D0]/',
    'http://example.xn--a/',
    'https://xn--a.example/',
    'http://xn--bcher-kva.１２７/',
    '//example.xn--a/',
    'www.example.xn--a/',
    'http://[fe80::1%25]/',
    'http://[fe80::1%25eth%2G0]/',
    'http://example.com:65536/',
    'http://example.com:99999/',
  ])('rejects URL %s', async v => {
    const schema = new Schema({ v: { type: 'url' } });
    await expect(schema.validate({ v })).rejects.toMatchObject({
      errors: [{ message: 'v is not a valid url' }],
    });
  });

  it('works for single-label host url', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://fastapi:3000/mcp',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('rejects invalid single-label host url', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://-fastapi:3000/mcp',
      },
      errors => {
        expect(errors).toHaveLength(1);
        expect(errors[0].message).toBe('v is not a valid url');
        done();
      },
    );
  });

  it('works for required empty string', done => {
    new Schema({
      v: {
        type: 'url',
        required: true,
      },
    }).validate(
      {
        v: '',
      },
      errors => {
        expect(errors.length).toBe(1);
        expect(errors[0].message).toBe('v is required');
        done();
      },
    );
  });

  it('works for type url', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://www.taobao.com',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('works for type url has query', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://www.taobao.com/abc?a=a',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('works for type url has hash', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://www.taobao.com/abc#!abc',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('works for type url has query and has', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://www.taobao.com/abc?abc=%23&b=a~c#abc',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('works for type url has multi hyphen', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'https://www.tao---bao.com',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });

  it('works for type not a valid url', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: 'http://www.taobao.com/abc?abc=%23&b=  a~c#abc    ',
      },
      errors => {
        expect(errors.length).toBe(1);
        expect(errors[0].message).toBe('v is not a valid url');
        done();
      },
    );
  });

  it('support skip schema', done => {
    new Schema({
      v: {
        type: 'url',
      },
    }).validate(
      {
        v: '//g.cn',
      },
      errors => {
        expect(errors).toBe(null);
        done();
      },
    );
  });
});
