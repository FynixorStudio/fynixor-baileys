import { createHash, hkdfSync } from 'node:crypto';

const HASH = 'sha256';
const HASH_LENGTH = 32;
const LT_HASH_LENGTH = 128;
const LT_HASH_SALT = 'WhatsApp Patch Integrity';

const toBuffer = value => Buffer.from(value);

export function md5(buffer) {
    return createHash('md5').update(toBuffer(buffer)).digest();
}

export function hkdf(buffer, expandedLength, info = {}) {
    if (!Number.isInteger(expandedLength) || expandedLength < 0) {
        throw new TypeError('expandedLength must be a non-negative integer');
    }

    const salt = info?.salt ? toBuffer(info.salt) : Buffer.alloc(0);
    const infoBytes = info?.info ? Buffer.from(info.info, 'utf8') : Buffer.alloc(0);
    return Buffer.from(hkdfSync(HASH, toBuffer(buffer), salt, infoBytes, expandedLength));
}

export function expandAppStateKeys(keyData) {
    const expanded = hkdf(keyData, 160, { info: 'WhatsApp Mutation Keys' });
    return {
        indexKey: expanded.subarray(0, HASH_LENGTH),
        valueEncryptionKey: expanded.subarray(HASH_LENGTH, HASH_LENGTH * 2),
        valueMacKey: expanded.subarray(HASH_LENGTH * 2, HASH_LENGTH * 3),
        snapshotMacKey: expanded.subarray(HASH_LENGTH * 3, HASH_LENGTH * 4),
        patchMacKey: expanded.subarray(HASH_LENGTH * 4, HASH_LENGTH * 5)
    };
}

class LTHashAntiTampering {
    apply(base, values, sign) {
        const out = Buffer.from(base);
        for (const value of values) {
            const derived = hkdf(value, LT_HASH_LENGTH, { info: LT_HASH_SALT });
            for (let offset = 0; offset < out.length; offset += 2) {
                const next = out.readUInt16LE(offset) + sign * derived.readUInt16LE(offset);
                out.writeUInt16LE(next & 0xffff, offset);
            }
        }
        return out;
    }

    subtractThenAdd(base, subtract, add) {
        return this.apply(this.apply(base, subtract, -1), add, 1);
    }
}

export { LTHashAntiTampering };
export const LT_HASH_ANTI_TAMPERING = new LTHashAntiTampering();
export const __wasmSimdActive = false;
