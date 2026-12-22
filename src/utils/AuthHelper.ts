//This reads src/test-data/TestResources/auth/auth.json, resolves environment variables if you use REPLACE_ME_... placeholders for secrets/IDs, caches OAuth 2.0 tokens until near expiry, and supports client_credentials, basic, bearer, and disabled/none auth.

import * as path from 'path';
import { APIRequestContext } from '@playwright/test';
import { JsonHelper } from './JsonHelper';

export interface ApiAuthConfig {
  enabled: boolean;
  type?: 'client_credentials' | 'basic' | 'bearer' | 'none';
  tokenUrl?: string;
  clientId?: string;
  clientSecret?: string;
  scope?: string;
  username?: string;
  password?: string;
  token?: string;
}

export interface ApiRegistryEntry {
  endpoint: string;
  auth: ApiAuthConfig;
}

export interface AuthConfigFile {
  apis: Record<string, ApiRegistryEntry>;
}

interface CachedToken {
  accessToken: string;
  expiresAt: number; // epoch ms
}

export class AuthHelper {
  private static readonly authFilePath = path.resolve(
    process.cwd(),
    'src/test-data/TestResources/auth/auth.json'
  );

  private static tokenCache = new Map<string, CachedToken>();

  static getApiEntry(apiKey: string): ApiRegistryEntry {
    const config = JsonHelper.readJson<AuthConfigFile>(this.authFilePath);
    const entry = config.apis?.[apiKey];
   

    if (!entry) {
      throw new Error(`API key "${apiKey}" was not found in auth.json`);
    }

    return entry;
  }

  private static resolveSecretValue(value?: string): string {
    if (!value) return '';
    // If auth.json has a placeholder like "REPLACE_ME_USERS_CLIENT_ID",
    // check process.env[value] first, otherwise return literal value.
    if (value.startsWith('REPLACE_ME') && process.env[value]) {
      return process.env[value]!;
    }
    return value;
  }

  static async getAuthHeaders(
    apiKey: string,
    request: APIRequestContext
  ): Promise<Record<string, string>> {
    const entry = this.getApiEntry(apiKey);
    const auth = entry.auth;

    if (!auth || auth.enabled === false || auth.type === 'none') {
      return {};
    }

    switch (auth.type) {
      case 'bearer': {
        const token = this.resolveSecretValue(auth.token);
        if (!token) {
          throw new Error(`Bearer token missing for API "${apiKey}"`);
        }
        return { Authorization: `Bearer ${token}` };
      }

      case 'basic': {
        const username = this.resolveSecretValue(auth.username);
        const password = this.resolveSecretValue(auth.password);
        const encoded = Buffer.from(`${username}:${password}`).toString('base64');
        return { Authorization: `Basic ${encoded}` };
      }

      case 'client_credentials': {
        const token = await this.getOAuth2ClientCredentialsToken(apiKey, auth, request);
        return { Authorization: `Bearer ${token}` };
      }

      default:
        throw new Error(`Unsupported auth type "${auth.type}" for API "${apiKey}"`);
    }
  }

  private static async getOAuth2ClientCredentialsToken(
    apiKey: string,
    auth: ApiAuthConfig,
    request: APIRequestContext
  ): Promise<string> {
    const cached = this.tokenCache.get(apiKey);
    const now = Date.now();
    // Refresh 30 seconds before actual expiration
    if (cached && cached.expiresAt - 30_000 > now) {
      return cached.accessToken;
    }

    if (!auth.tokenUrl) {
      throw new Error(`tokenUrl is required for client_credentials auth on "${apiKey}"`);
    }

    const clientId = this.resolveSecretValue(auth.clientId);
    const clientSecret = this.resolveSecretValue(auth.clientSecret);

    const formData: Record<string, string> = {
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    };

    if (auth.scope) {
      formData.scope = auth.scope;
    }

    const response = await request.post(auth.tokenUrl, {
      form: formData,
    });

    if (!response.ok()) {
      const body = await response.text();
      throw new Error(
        `Failed to fetch OAuth2 token for "${apiKey}" (${response.status()}): ${body}`
      );
    }

    const tokenPayload = (await response.json()) as {
      access_token: string;
      expires_in?: number;
    };

    const expiresInMs = (tokenPayload.expires_in ?? 3600) * 1000;
    this.tokenCache.set(apiKey, {
      accessToken: tokenPayload.access_token,
      expiresAt: now + expiresInMs,
    });

    return tokenPayload.access_token;
  }
}