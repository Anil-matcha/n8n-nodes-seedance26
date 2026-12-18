import {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  NodeOperationError,
  ILoadOptionsFunctions,
  INodePropertyOptions,
} from 'n8n-workflow';

import { submitTask, pollForResult, MODEL_REGISTRY } from '../../utils/MuapiClient';

const csv = (value: unknown): string[] =>
  String(value ?? '')
    .split(/[\n,]/)
    .map((v) => v.trim())
    .filter(Boolean);

function buildPayload(
  ctx: IExecuteFunctions,
  category: string,
  itemIndex: number,
): Record<string, unknown> {
  const get = (name: string) => ctx.getNodeParameter(name, itemIndex);
  const extra = get('extra') as { generate_audio?: boolean; seed?: number };
  const payload: Record<string, unknown> = {
    prompt: get('prompt'),
    resolution: get('resolution'),
  };
  if (extra.generate_audio !== undefined) payload.generate_audio = extra.generate_audio;
  if (extra.seed !== undefined && extra.seed >= 0) payload.seed = extra.seed;

  // Edit keeps the source clip length, so it takes no duration.
  if (category !== 'videoEdit') payload.duration = get('duration');
  // Aspect ratio only applies when no image or video input fixes the framing.
  if (category === 'textToVideo' || category === 'referenceToVideo') payload.aspect_ratio = get('aspect_ratio');

  if (category === 'imageToVideo') payload.image_url = get('image_url');
  if (category === 'firstLastFrame') payload.images_list = [get('first_frame_url'), get('last_frame_url')];
  if (category === 'videoEdit' || category === 'videoExtend') payload.video_url = get('video_url');

  if (category === 'referenceToVideo' || category === 'videoEdit') {
    const images = csv(get('ref_images'));
    const audios = csv(get('ref_audios'));
    if (images.length) payload.images_list = images;
    if (audios.length) payload.audios_list = audios;
  }
  if (category === 'referenceToVideo') {
    const videos = csv(get('ref_videos'));
    if (videos.length) payload.videos_list = videos;
  }
  return payload;
}

export class Seedance26Predictor implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Seedance 2.6',
    name: 'seedance26Predictor',
    icon: 'file:muapi-logo.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["model"] || "Seedance 2.6"}}',
    description: 'Create AI videos up to 4K with ByteDance Seedance 2.6: text, image, first/last frame, reference, edit and extend',
    defaults: {
      name: 'Seedance 2.6',
    },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [
      {
        name: 'seedance26Api',
        required: true,
      },
    ],
    properties: [
      {
        displayName: 'Category',
        name: 'category',
        type: 'options',
        noDataExpression: true,
        options: [
          { value: 'textToVideo', name: 'Text to Video' },
          { value: 'imageToVideo', name: 'Image to Video' },
          { value: 'firstLastFrame', name: 'First & Last Frame' },
          { value: 'referenceToVideo', name: 'Reference to Video' },
          { value: 'videoEdit', name: 'Video Edit' },
          { value: 'videoExtend', name: 'Video Extend' },
        ],
        default: 'textToVideo',
      },
      {
        displayName: 'Model',
        name: 'model',
        type: 'options',
        typeOptions: {
          loadOptionsDependsOn: ['category'],
          loadOptionsMethod: 'getModelsForCategory',
        },
        default: '',
        required: true,
      },

      {
        displayName: 'Prompt',
        name: 'prompt',
        type: 'string',
        typeOptions: { rows: 4 },
        default: '',
        required: true,
        description: 'For reference mode, refer to assets in order as @Image1, @Video1, @Audio1',
      },
      {
        displayName: 'Image URL',
        name: 'image_url',
        type: 'string',
        default: '',
        required: true,
        description: 'First-frame image. Output follows the image aspect ratio.',
        displayOptions: { show: { category: ['imageToVideo'] } },
      },
      {
        displayName: 'First Frame URL',
        name: 'first_frame_url',
        type: 'string',
        default: '',
        required: true,
        displayOptions: { show: { category: ['firstLastFrame'] } },
      },
      {
        displayName: 'Last Frame URL',
        name: 'last_frame_url',
        type: 'string',
        default: '',
        required: true,
        displayOptions: { show: { category: ['firstLastFrame'] } },
      },
      {
        displayName: 'Video URL',
        name: 'video_url',
        type: 'string',
        default: '',
        required: true,
        description: 'Source video to edit or extend',
        displayOptions: { show: { category: ['videoEdit', 'videoExtend'] } },
      },
      {
        displayName: 'Reference Image URLs',
        name: 'ref_images',
        type: 'string',
        default: '',
        description: 'Comma or newline separated URLs (up to 10)',
        displayOptions: { show: { category: ['referenceToVideo', 'videoEdit'] } },
      },
      {
        displayName: 'Reference Video URLs',
        name: 'ref_videos',
        type: 'string',
        default: '',
        description: 'Comma or newline separated URLs (up to 5)',
        displayOptions: { show: { category: ['referenceToVideo'] } },
      },
      {
        displayName: 'Reference Audio URLs',
        name: 'ref_audios',
        type: 'string',
        default: '',
        description: 'Comma or newline separated URLs (up to 5)',
        displayOptions: { show: { category: ['referenceToVideo', 'videoEdit'] } },
      },

      // Shared
      {
        displayName: 'Resolution',
        name: 'resolution',
        type: 'options',
        options: [
          { value: '720p', name: '720p' },
          { value: '1080p', name: '1080p' },
          { value: '4k', name: '4K' },
        ],
        default: '720p',
      },
      {
        displayName: 'Aspect Ratio',
        name: 'aspect_ratio',
        type: 'options',
        options: [
          { value: '16:9', name: '16:9 (Landscape)' },
          { value: '9:16', name: '9:16 (Portrait)' },
          { value: '1:1', name: '1:1 (Square)' },
          { value: '4:3', name: '4:3' },
          { value: '3:4', name: '3:4' },
          { value: '21:9', name: '21:9 (Ultrawide)' },
        ],
        default: '16:9',
        description: 'Only used when no reference image or video is supplied',
        displayOptions: { show: { category: ['textToVideo', 'referenceToVideo'] } },
      },
      {
        displayName: 'Duration (seconds)',
        name: 'duration',
        type: 'number',
        typeOptions: { minValue: 4, maxValue: 30 },
        default: 5,
        description: 'Output length, 4-30 seconds. For Video Extend this is the length of new footage.',
        displayOptions: { hide: { category: ['videoEdit'] } },
      },
      {
        displayName: 'Additional Fields',
        name: 'extra',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        options: [
          { displayName: 'Generate Audio', name: 'generate_audio', type: 'boolean', default: true },
          { displayName: 'Seed', name: 'seed', type: 'number', default: -1, description: 'Use -1 for random' },
        ],
      },

      {
        displayName: 'Options',
        name: 'options',
        type: 'collection',
        placeholder: 'Add Option',
        default: {},
        options: [
          {
            displayName: 'Max Wait Time (seconds)',
            name: 'maxWaitSeconds',
            type: 'number',
            default: 600,
          },
          {
            displayName: 'Poll Interval (seconds)',
            name: 'pollIntervalSeconds',
            type: 'number',
            default: 3,
          },
        ],
      },
    ],
  };

  methods = {
    loadOptions: {
      async getModelsForCategory(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
        const category = this.getCurrentNodeParameter('category') as string;
        const models = MODEL_REGISTRY[category] ?? [];
        return models.map((m) => ({ value: m.value, name: m.name, description: m.description }));
      },
    },
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const credentials = await this.getCredentials('seedance26Api');
    const apiKey = credentials.apiKey as string;
    const returnData: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i++) {
      const category = this.getNodeParameter('category', i) as string;
      const model = this.getNodeParameter('model', i) as string;
      const options = this.getNodeParameter('options', i) as { maxWaitSeconds?: number; pollIntervalSeconds?: number };

      const maxWaitMs = (options.maxWaitSeconds ?? 600) * 1000;
      const pollIntervalMs = (options.pollIntervalSeconds ?? 3) * 1000;

      const modelDef = (MODEL_REGISTRY[category] ?? []).find((m) => m.value === model);
      if (!modelDef) throw new NodeOperationError(this.getNode(), `Unknown model "${model}"`);

      const payload = buildPayload(this, category, i);

      try {
        const submitResponse = await submitTask(modelDef.endpoint, payload, apiKey);
        const result = await pollForResult(submitResponse.request_id, apiKey, { maxWaitMs, pollIntervalMs });
        returnData.push({ json: { ...result, model, category } });
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({ json: { error: (error as Error).message, model, category }, pairedItem: i });
        } else {
          throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
        }
      }
    }
    return [returnData];
  }
}
