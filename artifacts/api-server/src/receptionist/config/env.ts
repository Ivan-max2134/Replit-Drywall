function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    throw new Error(`Required environment variable ${name} is not set`);
  }
  return value.trim();
}

function optionalEnv(name: string): string | undefined {
  const value = process.env[name];
  return value?.trim() || undefined;
}

export function getRetellApiKey(): string {
  return requireEnv("RETELL_API_KEY");
}

export function getOptionalEnv(name: string): string | undefined {
  return optionalEnv(name);
}

export function getVapiWebhookSecret(): string | undefined {
  return optionalEnv("VAPI_WEBHOOK_SECRET");
}

export const envConfig = {
  get retellApiKey() {
    return getRetellApiKey();
  },
  get vapiWebhookSecret() {
    return getVapiWebhookSecret();
  },
  get twilioAccountSid() {
    return optionalEnv("TWILIO_ACCOUNT_SID");
  },
  get twilioAuthToken() {
    return optionalEnv("TWILIO_AUTH_TOKEN");
  },
  get twilioPhoneNumber() {
    return optionalEnv("TWILIO_PHONE_NUMBER");
  },
  get crmApiKey() {
    return optionalEnv("CRM_API_KEY");
  },
};
