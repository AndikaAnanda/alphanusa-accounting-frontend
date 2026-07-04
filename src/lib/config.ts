import { env } from '$env/dynamic/public';

/**
 * When true, services return local sample data immediately instead of calling the API.
 * Defaults to true because there's no backend yet — this avoids a several-second hang per
 * navigation while axios waits on a connection nothing is listening on. Flip
 * PUBLIC_USE_MOCK_API to "false" once the real backend is reachable.
 */
export const USE_MOCK_API = env.PUBLIC_USE_MOCK_API !== 'false';
