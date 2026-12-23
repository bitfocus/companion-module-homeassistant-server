import type { CompanionStaticConfigFields, CompanionTlsTrustValue } from '@companion-module/base'
import type { HassSchema } from './schema.js'

export type DeviceConfig = {
	url?: string
	tls_trust?: CompanionTlsTrustValue
}

export type DeviceSecrets = {
	access_token?: string
}

export const ConfigFields: CompanionStaticConfigFields<HassSchema> = [
	{
		type: 'textinput',
		id: 'url',
		label: 'Home Assistant Url',
		width: 6,
	},
	{
		type: 'tls-trust',
		id: 'tls_trust',
		label: 'TLS Certificate',
		width: 6,
	},
	{
		type: 'secret-text',
		id: 'access_token',
		label: 'Access Token',
		width: 6,
	},
]
