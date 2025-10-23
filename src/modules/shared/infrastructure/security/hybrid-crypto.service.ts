import { createCipheriv, createDecipheriv, randomBytes, publicEncrypt, privateDecrypt } from 'node:crypto';

export interface EncryptedBundle {
  encryptedPayload: object;
  encryptedKey: string; // base64
  iv: string; // base64
  authTag: string; // base64
}

export class HybridCryptoService {
  constructor(private readonly rsaPublicKey?: string, private readonly rsaPrivateKey?: string) {}

  encrypt(payload: object): EncryptedBundle {
    if (!this.rsaPublicKey) throw new Error('RSA public key not configured');
    const iv = randomBytes(12);
    const aesKey = randomBytes(32);
    const cipher = createCipheriv('aes-256-gcm', aesKey, iv);
    const json = Buffer.from(JSON.stringify(payload), 'utf8');
    const enc = Buffer.concat([cipher.update(json), cipher.final()]);
    const authTag = cipher.getAuthTag();
    const encryptedKey = publicEncrypt(this.rsaPublicKey, aesKey).toString('base64');
    return {
      encryptedPayload: { data: enc.toString('base64') },
      encryptedKey,
      iv: iv.toString('base64'),
      authTag: authTag.toString('base64'),
    };
  }

  decrypt(bundle: EncryptedBundle): object {
    if (!this.rsaPrivateKey) throw new Error('RSA private key not configured');
    const aesKey = privateDecrypt(this.rsaPrivateKey, Buffer.from(bundle.encryptedKey, 'base64'));
    const iv = Buffer.from(bundle.iv, 'base64');
    const authTag = Buffer.from(bundle.authTag, 'base64');
    const decipher = createDecipheriv('aes-256-gcm', aesKey, iv);
    decipher.setAuthTag(authTag);
    const dataB64 = (bundle.encryptedPayload as any).data as string;
    const enc = Buffer.from(dataB64, 'base64');
    const dec = Buffer.concat([decipher.update(enc), decipher.final()]);
    return JSON.parse(dec.toString('utf8'));
  }
}
