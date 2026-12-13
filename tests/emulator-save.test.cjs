const test = require('node:test');
const assert = require('node:assert/strict');
const {webcrypto} = require('node:crypto');

const originalIndexedDBDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'indexedDB');
const originalCryptoDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'crypto');

function restoreGlobal(name, descriptor) {
  if (descriptor) Object.defineProperty(globalThis, name, descriptor);
  else delete globalThis[name];
}

function makeDatabase(record) {
  return {
    objectStoreNames: {contains: name => name === 'saves'},
    transaction(storeName, mode) {
      assert.equal(storeName, 'saves');
      assert.equal(mode, 'readonly');
      return {
        objectStore(name) {
          assert.equal(name, 'saves');
          return {
            get(key) {
              assert.match(key, /^[a-f0-9]{64}$/i);
              const request = {};
              queueMicrotask(() => {
                request.result = record;
                request.onsuccess?.();
              });
              return request;
            }
          };
        }
      };
    },
    close() {}
  };
}

function installDatabase(record) {
  const db = makeDatabase(record);
  globalThis.crypto = webcrypto;
  globalThis.indexedDB = {
    open(name) {
      assert.equal(name, 'reader-browser-b1');
      const request = {};
      queueMicrotask(() => {
        request.result = db;
        request.onsuccess?.();
      });
      return request;
    }
  };
}

async function hash(bytes) {
  return [...new Uint8Array(await webcrypto.subtle.digest('SHA-256', bytes))]
    .map(byte => byte.toString(16).padStart(2, '0')).join('');
}

test('loads the latest checksum-valid cartridge save without writing to storage', async () => {
  const bytes = new Uint8Array([1, 2, 3, 4]);
  installDatabase({current: {bytes, hash: await hash(bytes), at: 123}});
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');
  const result = await loadEmulatorCartridgeSave('a'.repeat(64));
  assert.deepEqual([...result.bytes], [1, 2, 3, 4]);
  assert.equal(result.savedAt, 123);
  assert.equal(result.recovered, false);
});

test('falls back to the previous checksum-valid cartridge save', async () => {
  const bytes = new Uint8Array([9, 8, 7]);
  installDatabase({
    current: {bytes: new Uint8Array([0]), hash: 'invalid'},
    previous: {bytes, hash: await hash(bytes), at: 456}
  });
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');
  const result = await loadEmulatorCartridgeSave('b'.repeat(64));
  assert.deepEqual([...result.bytes], [9, 8, 7]);
  assert.equal(result.savedAt, 456);
  assert.equal(result.recovered, true);
});

test('returns null when no cartridge save exists', async () => {
  installDatabase(undefined);
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');
  assert.equal(await loadEmulatorCartridgeSave('c'.repeat(64)), null);
});

test('rejects a corrupted save and invalid ROM identifiers', async () => {
  installDatabase({current: {bytes: new Uint8Array([1, 2]), hash: 'not-the-digest'}});
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');
  await assert.rejects(loadEmulatorCartridgeSave('d'.repeat(64)), /integrity check/);
  await assert.rejects(loadEmulatorCartridgeSave('not-a-rom-hash'), /valid cartridge identifier/);
});

test.after(() => {
  restoreGlobal('indexedDB', originalIndexedDBDescriptor);
  restoreGlobal('crypto', originalCryptoDescriptor);
});

test('accepts ArrayBuffer-backed typed-array views without reading adjacent bytes', async () => {
  const backing = new Uint8Array([99, 1, 2, 3, 88]);
  const view = backing.subarray(1, 4);
  installDatabase({current: {bytes: view, hash: await hash(view), at: 789}});
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');
  const result = await loadEmulatorCartridgeSave('e'.repeat(64));
  assert.deepEqual([...result.bytes], [1, 2, 3]);
});

test('rejects unsupported browser storage and cryptography APIs clearly', async () => {
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');

  Object.defineProperty(globalThis, 'indexedDB', {
    configurable: true,
    writable: true,
    value: undefined
  });
  globalThis.crypto = webcrypto;
  await assert.rejects(loadEmulatorCartridgeSave('f'.repeat(64)), /does not support the secure local save handoff/);

  globalThis.indexedDB = {open() { throw new Error('should not be reached'); }};
  Object.defineProperty(globalThis, 'crypto', {
    configurable: true,
    writable: true,
    value: undefined
  });
  await assert.rejects(loadEmulatorCartridgeSave('f'.repeat(64)), /does not support the secure local save handoff/);
});

test('rejects records when neither current nor previous snapshot has a valid checksum', async () => {
  installDatabase({
    current: {bytes: new Uint8Array([1, 2]), hash: '0'.repeat(64)},
    previous: {bytes: new Uint8Array([3, 4]), hash: '1'.repeat(64)}
  });
  const {loadEmulatorCartridgeSave} = await import('../js/emulator-save.js');
  await assert.rejects(loadEmulatorCartridgeSave('1'.repeat(64)), /integrity check/);
});
