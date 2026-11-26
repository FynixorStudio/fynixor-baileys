export interface HkdfInfo {
    salt?: Uint8Array | undefined;
    info?: string | undefined;
}

export interface ExpandedAppStateKeys {
    indexKey: Uint8Array;
    valueEncryptionKey: Uint8Array;
    valueMacKey: Uint8Array;
    snapshotMacKey: Uint8Array;
    patchMacKey: Uint8Array;
}

export declare const __wasmSimdActive: boolean;

export declare function md5(buffer: Uint8Array): Uint8Array;

export declare function hkdf(buffer: Uint8Array, expandedLength: number, info?: HkdfInfo): Uint8Array;

export declare function expandAppStateKeys(keyData: Uint8Array): ExpandedAppStateKeys;

export declare class LTHashAntiTampering {
    subtractThenAdd(base: Uint8Array, subtract: Uint8Array[], add: Uint8Array[]): Uint8Array;
}

export declare const LT_HASH_ANTI_TAMPERING: LTHashAntiTampering;
