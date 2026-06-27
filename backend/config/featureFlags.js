export const featureFlags = {
  AI_ENABLED: process.env.FEATURE_AI === 'true' || false,
  VOICE_CALLS_ENABLED: process.env.FEATURE_VOICE_CALLS === 'true' || false,
  VIDEO_CALLS_ENABLED: process.env.FEATURE_VIDEO_CALLS === 'true' || false,
  E2EE_ENABLED: process.env.FEATURE_E2EE === 'true' || false,
  PUSH_NOTIFICATIONS_ENABLED: process.env.FEATURE_PUSH_NOTIFICATIONS === 'true' || false,
};

export const isFeatureEnabled = (featureName) => {
  return !!featureFlags[featureName];
};
