import axios, { AxiosInstance, AxiosResponse } from 'axios';

const BASE_URL = 'https://api.muapi.ai/api/v1';

export interface PollOptions {
  maxWaitMs?: number;
  pollIntervalMs?: number;
}

export interface TaskResult {
  request_id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  outputs?: unknown[];
  error?: string;
  [key: string]: unknown;
}

export interface SubmitResponse {
  request_id: string;
  [key: string]: unknown;
}

function createClient(apiKey: string): AxiosInstance {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'x-api-key': apiKey,
      'Content-Type': 'application/json',
    },
    timeout: 60_000,
  });
}

export async function submitTask(
  endpoint: string,
  params: Record<string, unknown>,
  apiKey: string,
): Promise<SubmitResponse> {
  const client = createClient(apiKey);
  const response: AxiosResponse<SubmitResponse> = await client.post(`/${endpoint}`, params);
  return response.data;
}

export async function getTaskResult(
  requestId: string,
  apiKey: string,
): Promise<TaskResult> {
  const client = createClient(apiKey);
  const response: AxiosResponse<TaskResult> = await client.get(
    `/predictions/${requestId}/result`,
  );
  return response.data;
}

export async function pollForResult(
  requestId: string,
  apiKey: string,
  options: PollOptions = {},
): Promise<TaskResult> {
  const maxWaitMs = options.maxWaitMs ?? 600_000; // 10 minutes
  const pollIntervalMs = options.pollIntervalMs ?? 3_000; // 3 seconds

  const deadline = Date.now() + maxWaitMs;

  while (Date.now() < deadline) {
    const result = await getTaskResult(requestId, apiKey);

    if (result.status === 'completed') {
      return result;
    }

    if (result.status === 'failed') {
      throw new Error(`Task ${requestId} failed: ${result.error ?? 'Unknown error'}`);
    }

    // Still pending/processing — wait before next poll
    await new Promise<void>((resolve) => setTimeout(resolve, pollIntervalMs));
  }

  throw new Error(
    `Task ${requestId} did not complete within ${maxWaitMs / 1000}s timeout`,
  );
}

// ─── Model registry ──────────────────────────────────────────────────────────

export interface ModelDefinition {
  value: string;
  name: string;
  endpoint: string;
  description: string;
}

export const MODEL_REGISTRY: Record<string, ModelDefinition[]> = {
  textToVideo: [
    { value: 'seedance-2.6-intl-text-to-video', name: 'Seedance 2.6 (T2V, Intl)', endpoint: 'seedance-2.6-intl-text-to-video', description: 'Seedance 2.6 text-to-video, 720p/1080p/4K, 4-30s' },
    { value: 'seedance-2.6-text-to-video', name: 'Seedance 2.6 (T2V, Standard)', endpoint: 'seedance-2.6-text-to-video', description: 'Seedance 2.6 text-to-video, 720p/1080p/4K, 4-30s' },
    { value: 'seedance-2.6-spicy-text-to-video', name: 'Seedance 2.6 (T2V, Spicy)', endpoint: 'seedance-2.6-spicy-text-to-video', description: 'Relaxed moderation. Seedance 2.6 text-to-video, 720p/1080p/4K, 4-30s' },
  ],
  imageToVideo: [
    { value: 'seedance-2.6-intl-image-to-video', name: 'Seedance 2.6 (I2V, Intl)', endpoint: 'seedance-2.6-intl-image-to-video', description: 'Seedance 2.6 image-to-video, 720p/1080p/4K, 4-30s' },
    { value: 'seedance-2.6-image-to-video', name: 'Seedance 2.6 (I2V, Standard)', endpoint: 'seedance-2.6-image-to-video', description: 'Seedance 2.6 image-to-video, 720p/1080p/4K, 4-30s' },
    { value: 'seedance-2.6-spicy-image-to-video', name: 'Seedance 2.6 (I2V, Spicy)', endpoint: 'seedance-2.6-spicy-image-to-video', description: 'Relaxed moderation. Seedance 2.6 image-to-video, 720p/1080p/4K, 4-30s' },
  ],
  firstLastFrame: [
    { value: 'seedance-2.6-intl-first-last-frame', name: 'Seedance 2.6 (First & Last Frame, Intl)', endpoint: 'seedance-2.6-intl-first-last-frame', description: 'Seedance 2.6 video that transitions from a first frame to a last frame' },
    { value: 'seedance-2.6-first-last-frame', name: 'Seedance 2.6 (First & Last Frame, Standard)', endpoint: 'seedance-2.6-first-last-frame', description: 'Seedance 2.6 video that transitions from a first frame to a last frame' },
    { value: 'seedance-2.6-spicy-first-last-frame', name: 'Seedance 2.6 (First & Last Frame, Spicy)', endpoint: 'seedance-2.6-spicy-first-last-frame', description: 'Relaxed moderation. Seedance 2.6 video that transitions from a first frame to a last frame' },
  ],
  referenceToVideo: [
    { value: 'seedance-2.6-intl-reference-to-video', name: 'Seedance 2.6 (Reference, Intl)', endpoint: 'seedance-2.6-intl-reference-to-video', description: 'Seedance 2.6 reference-to-video with image, video and audio references' },
    { value: 'seedance-2.6-reference-to-video', name: 'Seedance 2.6 (Reference, Standard)', endpoint: 'seedance-2.6-reference-to-video', description: 'Seedance 2.6 reference-to-video with image, video and audio references' },
    { value: 'seedance-2.6-spicy-reference-to-video', name: 'Seedance 2.6 (Reference, Spicy)', endpoint: 'seedance-2.6-spicy-reference-to-video', description: 'Relaxed moderation. Seedance 2.6 reference-to-video with image, video and audio references' },
  ],
  videoEdit: [
    { value: 'seedance-2.6-intl-video-edit', name: 'Seedance 2.6 (Video Edit, Intl)', endpoint: 'seedance-2.6-intl-video-edit', description: 'Seedance 2.6 video edit; output keeps the source length' },
    { value: 'seedance-2.6-video-edit', name: 'Seedance 2.6 (Video Edit, Standard)', endpoint: 'seedance-2.6-video-edit', description: 'Seedance 2.6 video edit; output keeps the source length' },
    { value: 'seedance-2.6-spicy-video-edit', name: 'Seedance 2.6 (Video Edit, Spicy)', endpoint: 'seedance-2.6-spicy-video-edit', description: 'Relaxed moderation. Seedance 2.6 video edit; output keeps the source length' },
  ],
  videoExtend: [
    { value: 'seedance-2.6-intl-video-extend', name: 'Seedance 2.6 (Video Extend, Intl)', endpoint: 'seedance-2.6-intl-video-extend', description: 'Seedance 2.6 video extend; continues from the last frame' },
    { value: 'seedance-2.6-video-extend', name: 'Seedance 2.6 (Video Extend, Standard)', endpoint: 'seedance-2.6-video-extend', description: 'Seedance 2.6 video extend; continues from the last frame' },
    { value: 'seedance-2.6-spicy-video-extend', name: 'Seedance 2.6 (Video Extend, Spicy)', endpoint: 'seedance-2.6-spicy-video-extend', description: 'Relaxed moderation. Seedance 2.6 video extend; continues from the last frame' },
  ],
};
