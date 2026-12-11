import {
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class Seedance26Api implements ICredentialType {
  name = 'seedance26Api';
  displayName = 'Seedance 2.6 API';
  documentationUrl = 'https://muapi.ai/access-keys';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: {
        password: true,
      },
      default: '',
      required: true,
    },
  ];
}
