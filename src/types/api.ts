export type Language = 'ru' | 'en' | 'he' | 'ar'
export type ClientPlatform = 'admin-web'

export interface ApiHeaders {
  'Accept-Language': Language
  'API-Version': string
  'Client-Platform': ClientPlatform
  'Client-Version': string
  'Request-ID'?: string
  Authorization?: string
}
