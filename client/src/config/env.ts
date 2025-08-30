import { string, object, optional, safeParse, flatten } from 'valibot';

const createEnv = () => {
  const EnvSchema = object({
    API_URL: string(),
    BETTER_AUTH_URL: optional(string(), 'https://localhost:3002'),
  });

  const envVars = Object.entries(import.meta.env).reduce<
    Record<string, string>
  >((acc, curr) => {
    const [key, value] = curr;
    if (key.startsWith('VITE_')) {
      acc[key.replace('VITE_', '')] = value;
    }
    return acc;
  }, {});

  const parsedEnv = safeParse(EnvSchema, envVars);

  if (!parsedEnv.success) {
    throw new Error(
      `Invalid env provided.
  The following variables are missing or invalid:
  ${Object.keys(flatten(parsedEnv.issues).nested!).join(', ')}
  `,
    );
  }

  return parsedEnv.output;
};

export const env = createEnv();
