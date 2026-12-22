//A small wrapper around APIRequestContext so specs stay concise and don't repeat endpoint lookup, JSON headers, or auth header merging.

import { APIRequestContext, APIResponse } from '@playwright/test';
import { AuthHelper } from './AuthHelper';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async postJson(
    apiKey: string,
    payload: unknown,
    options: { subPath?: string; extraHeaders?: Record<string, string> } = {}
  ): Promise<APIResponse> {
    const entry = AuthHelper.getApiEntry(apiKey);
    const authHeaders = await AuthHelper.getAuthHeaders(apiKey, this.request);

    const baseUrl = entry.endpoint.replace(/\/+$/, '');
    const suffix = options.subPath ? `/${options.subPath.replace(/^\/+/, '')}` : '';
    const url = `${baseUrl}${suffix}`;

    return this.request.post(url, {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...authHeaders,
        ...options.extraHeaders,
      },
    });
  }
}