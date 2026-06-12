import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminDirectorytenantApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminDirectorytenantApi';

        displayName = 'Azure Azsadmin Directorytenant API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminDirectorytenant/azure-azsadmin-directorytenant.png', dark: 'file:../nodes/AzureAzsadminDirectorytenant/azure-azsadmin-directorytenant.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Directorytenant API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
