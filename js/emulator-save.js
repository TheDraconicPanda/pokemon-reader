const DATABASE_NAME = 'reader-browser-b1';

function asBytes(value) {
  if (value instanceof Uint8Array) return new Uint8Array(value);
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  return null;
}

async function sha256(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function openExistingDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME);
    let missing = false;
    request.onupgradeneeded = () => {
      // Opening a missing database must not create a competing, empty schema.
      missing = true;
      request.transaction.abort();
    };
    request.onsuccess = () => {
      if (missing || !request.result.objectStoreNames.contains('saves')) {
        request.result.close();
        reject(new Error('Emulator save storage is not initialized. Open the Emulator and load your cartridge first.'));
        return;
      }
      resolve(request.result);
    };
    request.onerror = () => reject(missing
      ? new Error('Emulator save storage is not initialized. Open the Emulator and load your cartridge first.')
      : request.error || new Error('Could not open Emulator save storage.'));
    request.onblocked = () => reject(new Error('Emulator save storage is busy. Close other Emulator tabs and try again.'));
  });
}

function readSaveRecord(db, romHash) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('saves', 'readonly');
    const request = transaction.objectStore('saves').get(romHash);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error('Could not read the cartridge save.'));
    transaction.onabort = () => reject(transaction.error || new Error('Cartridge save read was interrupted.'));
  });
}

/**
 * Read the Emulator's latest checksum-verified cartridge save.
 * This is deliberately read-only: Reader never writes to the Emulator database.
 */
export async function loadEmulatorCartridgeSave(romHash) {
  if (!/^[a-f0-9]{64}$/i.test(romHash || '')) {
    throw new Error('The Emulator handoff did not include a valid cartridge identifier.');
  }
  if (!globalThis.indexedDB || !globalThis.crypto?.subtle) {
    throw new Error('This browser does not support the secure local save handoff.');
  }

  const db = await openExistingDatabase();
  try {
    const record = await readSaveRecord(db, romHash);
    if (!record) return null;

    for (const slot of ['current', 'previous']) {
      const snapshot = record[slot];
      const bytes = asBytes(snapshot?.bytes);
      if (!bytes?.length || typeof snapshot.hash !== 'string') continue;
      if (await sha256(bytes) === snapshot.hash.toLowerCase()) {
        return { bytes, savedAt: snapshot.at || null, recovered: slot === 'previous' };
      }
    }
    throw new Error('The Emulator cartridge save failed its integrity check. The original records were left untouched.');
  } finally {
    db.close();
  }
}
