
export interface HeaderOptions {
  apiKey?: string;
  username?: string;
  password?: string;
  token?: string;
  contentType?: string;
  customHeaders?: Record<string, string>;
}

export const getApiHeaders = ({
  apiKey,
  username,
  password,
  token,
  contentType = 'application/json',
  customHeaders = {},
}: HeaderOptions = {}): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': contentType,
    ...customHeaders,
  };

  if (apiKey) {
    headers["key"] = apiKey;
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (username && password) {
    const encoded = btoa(`${username}:${password}`);
    headers['Authorization'] = `Basic ${encoded}`;
  }

  return headers;
};