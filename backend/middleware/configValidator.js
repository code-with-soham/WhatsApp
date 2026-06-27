import { Logger } from '../src/utils/Logger.js';

const REQUIRED_ENV_VARS = [
  'PORT',
  'MONGO_URI',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
  'CLIENT_URL',
];

export const validateConfig = () => {
  const missingVars = REQUIRED_ENV_VARS.filter(
    (envVar) => !process.env[envVar]
  );

  if (missingVars.length > 0) {
    Logger.error(
      `FATAL STARTUP ERROR: Missing required environment variables: ${missingVars.join(', ')}`
    );
    process.exit(1); // Fail fast
  }
  
  Logger.info('Configuration validation passed.');
};
