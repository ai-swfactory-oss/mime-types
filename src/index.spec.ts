import { describe, expect, it } from 'vitest'

import { charset, contentType, extension, extensions, lookup, types } from './index'

describe('MimeTypes', () => {
  describe('lookup', () => {
    it.each([
      ['json', 'application/json'],
      ['md', 'text/markdown'],
      ['XML', 'application/xml'],
      ['html', 'text/html'],
      ['txt', 'text/plain'],
      ['png', 'image/png'],
      ['pdf', 'application/pdf'],
    ])('should lookup MIME type for %s', (input, expected) => {
      expect(lookup(input)).toBe(expected)
    })

    it.each([
      ['path/to/file.jpeg', 'image/jpeg'],
      ['archive.zip', 'application/zip'],
      ['/absolute/path.html', 'text/html'],
    ])('should lookup MIME type for path %s', (path, expected) => {
      expect(lookup(path)).toBe(expected)
    })

    it.each([['unknown'], ['.nonexistent'], ['path/to/noextension'], ['path/to/.hiddenfile']])(
      'should return false for unknown extension %s',
      input => {
        expect(lookup(input)).toBe(false)
      },
    )

    it.each([[undefined], [null], [123], ['']])('should handle invalid input %s', input => {
      expect(lookup(input)).toBe(false)
    })
  })

  describe('contentType', () => {
    it.each([
      ['html', 'text/html; charset=utf-8'],
      ['json', 'application/json; charset=utf-8'],
      ['png', 'image/png'],
    ])('should create Content-Type header from extension %s', (ext, expected) => {
      expect(contentType(ext)).toBe(expected)
    })

    it.each([
      ['text/plain', 'text/plain; charset=utf-8'],
      ['text/plain; charset=iso-8859-1', 'text/plain; charset=iso-8859-1'],
      ['application/xml', 'application/xml'],
    ])('should create Content-Type header from MIME type %s', (mime, expected) => {
      expect(contentType(mime)).toBe(expected)
    })

    it.each([['unknown']])('should return false for unknown type %s', type => {
      expect(contentType(type)).toBe(false)
    })

    it.each([[undefined], [null], [123], ['']])('should handle invalid input %s', input => {
      expect(contentType(input)).toBe(false)
    })
  })

  describe('extension', () => {
    it.each([
      ['application/json', 'json'],
      ['text/html', 'html'],
      ['image/jpeg', 'jpeg'],
      ['application/vnd.ms-excel', 'xls'],
      ['IMAGE/PNG', 'png'],
      ['text/plain; charset=utf-8', 'txt'],
    ])('should get default extension for MIME type %s', (mime, expected) => {
      expect(extension(mime)).toBe(expected)
    })

    it.each([['application/x-unknown'], ['foo/bar']])('should return false for unknown MIME type %s', mime => {
      expect(extension(mime)).toBe(false)
    })

    it.each([[undefined], [null], [123], ['']])('should handle invalid input %s', input => {
      expect(extension(input)).toBe(false)
    })
  })

  describe('charset', () => {
    it.each([
      ['text/html', 'UTF-8'],
      ['text/plain', 'UTF-8'],
      ['application/json', 'UTF-8'],
      ['application/javascript', 'UTF-8'],
      ['application/xml', false],
      ['TEXT/XML', 'UTF-8'],
      ['text/markdown; foo=bar', 'UTF-8'],
    ])('should get default charset for MIME type %s', (mime, expected) => {
      expect(charset(mime)).toBe(expected)
    })

    it.each([['image/png'], ['application/octet-stream'], ['application/x-custom']])(
      'should return false for types without specific charset %s',
      mime => {
        expect(charset(mime)).toBe(false)
      },
    )

    it.each([[undefined], [null], [123], ['']])('should handle invalid input %s', input => {
      expect(charset(input)).toBe(false)
    })
  })

  describe('Data Maps', () => {
    it('should have html in types map', () => {
      expect(types.html).toBe('text/html')
    })

    it('should have js in types map', () => {
      expect(types.js).toBe('text/javascript')
    })

    it('should have json in types map', () => {
      expect(types.json).toBe('application/json')
    })

    it('should have many entries in types map', () => {
      expect(Object.keys(types).length).toBeGreaterThan(100)
    })

    it('should have html in extensions map', () => {
      expect(extensions['text/html']).toContain('html')
    })

    it('should have json in extensions map', () => {
      expect(extensions['application/json']).toContain('json')
    })

    it('should have png in extensions map', () => {
      expect(extensions['image/png']).toEqual(['png'])
    })

    it('should have many entries in extensions map', () => {
      expect(Object.keys(extensions).length).toBeGreaterThan(100)
    })
  })
})

const CLAIMED_BY_SEVERAL_TYPES = [
  ['3gpp', 'video/3gpp'],
  ['aac', 'audio/aac'],
  ['ac', 'application/pkix-attr-cert'],
  ['asc', 'application/pgp-keys'],
  ['bdoc', 'application/bdoc'],
  ['bmp', 'image/bmp'],
  ['deb', 'application/x-debian-package'],
  ['dll', 'application/x-msdownload'],
  ['dmg', 'application/x-apple-diskimage'],
  ['emf', 'image/emf'],
  ['exe', 'application/x-msdos-program'],
  ['fdf', 'application/fdf'],
  ['ico', 'image/vnd.microsoft.icon'],
  ['iso', 'application/x-iso9660-image'],
  ['jpgm', 'image/jpm'],
  ['jpm', 'image/jpm'],
  ['js', 'text/javascript'],
  ['key', 'application/vnd.apple.keynote'],
  ['m4a', 'audio/mp4'],
  ['mp3', 'audio/mpeg'],
  ['mp4', 'application/mp4'],
  ['mpg4', 'application/mp4'],
  ['mpp', 'application/dash-patch+xml'],
  ['msi', 'application/x-msdownload'],
  ['mts', 'video/mp2t'],
  ['numbers', 'application/vnd.apple.numbers'],
  ['obj', 'model/obj'],
  ['org', 'application/vnd.lotus-organizer'],
  ['pages', 'application/vnd.apple.pages'],
  ['pcx', 'image/vnd.zbrush.pcx'],
  ['pdb', 'application/vnd.palm'],
  ['prc', 'model/prc'],
  ['ra', 'audio/x-pn-realaudio'],
  ['rar', 'application/vnd.rar'],
  ['rtf', 'application/rtf'],
  ['sql', 'application/sql'],
  ['stl', 'model/stl'],
  ['sub', 'text/vnd.dvb.subtitle'],
  ['wav', 'audio/wave'],
  ['wmf', 'image/wmf'],
  ['wmz', 'application/x-ms-wmz'],
  ['x3db', 'model/x3d+fastinfoset'],
  ['x3dv', 'model/x3d-vrml'],
  ['xfdf', 'application/xfdf'],
  ['xlf', 'application/xliff+xml'],
  ['xml', 'application/xml'],
  ['xsl', 'application/xml'],
]

const typesByExtension = new Map<string, string>(Object.entries(types))

const extensionsByType = new Map<string, readonly string[]>(Object.entries(extensions))

describe('lookups return the same results as before', () => {
  it.each(CLAIMED_BY_SEVERAL_TYPES)(
    'lookup gives an extension several types claim, %s, the type the source preference picks',
    (ext, type) => {
      expect(lookup(ext)).toBe(type)
    },
  )

  it.each(CLAIMED_BY_SEVERAL_TYPES)(
    'the types map gives an extension several types claim, %s, the type the source preference picks',
    (ext, type) => {
      expect(typesByExtension.get(ext)).toBe(type)
    },
  )

  it.each([
    ['application/octet-stream', 'bin'],
    ['application/x-msdownload', 'exe'],
    ['audio/wave', 'wav'],
    ['video/mp4', 'mp4'],
    ['application/xml', 'xml'],
  ])('extension gives %s its first declared extension', (type, ext) => {
    expect(extension(type)).toBe(ext)
  })

  it.each([
    { type: 'application/x-msdownload', declared: ['exe', 'dll', 'com', 'bat', 'msi'] },
    { type: 'application/mp4', declared: ['mp4', 'mpg4', 'mp4s', 'm4p'] },
    { type: 'application/xml', declared: ['xml', 'xsl', 'xsd', 'rng'] },
  ])('the extensions map gives $type every extension it declares, in order', ({ type, declared }) => {
    expect(extensionsByType.get(type)).toEqual(declared)
  })

  it.each([
    ['js', 'text/javascript; charset=utf-8'],
    ['sub', 'text/vnd.dvb.subtitle; charset=utf-8'],
    ['xml', 'application/xml'],
    ['rtf', 'application/rtf'],
    ['mp3', 'audio/mpeg'],
  ])('contentType gives %s its header', (ext, header) => {
    expect(contentType(ext)).toBe(header)
  })

  it.each([
    ['text/javascript', 'UTF-8'],
    ['text/xml', 'UTF-8'],
    ['text/rtf', 'UTF-8'],
    ['application/xml', false],
    ['application/rtf', false],
  ])('charset gives %s its charset', (type, expected) => {
    expect(charset(type)).toBe(expected)
  })
})
