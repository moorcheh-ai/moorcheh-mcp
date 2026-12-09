#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { z } from 'zod';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Import tools
import { listNamespacesTool, createNamespaceTool, deleteNamespaceTool } from './tools/namespace-tools.js';
import {
  uploadTextTool,
  uploadVectorsTool,
  deleteDataTool,
  getDataTool,
  fetchTextDataTool,
  uploadFileTool,
  listFilesTool,
  deleteFileTool,
} from './tools/data-tools.js';
import { searchTool, answerTool } from './tools/search-tools.js';

// Import resources
import {
  namespacesResource,
  apiDocsResource,
  configHelpResource,
  namespaceCreationGuideResource,
  searchOptimizationGuideResource,
  dataOrganizationGuideResource,
  aiAnswerSetupGuideResource
} from './utils/resources.js';

// Import prompts
import {
  searchOptimizationPrompt,
  dataOrganizationPrompt,
  aiAnswerSetupPrompt
} from './utils/prompts.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const { version: SERVER_VERSION } = JSON.parse(
  readFileSync(join(__dirname, '../../package.json'), 'utf8')
);

function registerTool(server, tool) {
  const fields = tool.parameters ?? {};
  const config = { description: tool.description };
  if (Object.keys(fields).length > 0) {
    config.inputSchema = z.object(fields);
  }
  server.registerTool(tool.name, config, tool.handler);
}

function registerStaticResource(server, name, resource) {
  server.registerResource(
    name,
    resource.uri,
    {
      description: resource.description,
      mimeType: resource.mimeType,
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: resource.mimeType,
          text: await resource.handler(),
        },
      ],
    })
  );
}

function createServer() {
  const server = new McpServer({
    name: 'Moorcheh',
    version: SERVER_VERSION,
  });

  registerStaticResource(server, 'namespaces', namespacesResource);
  registerStaticResource(server, 'api-docs', apiDocsResource);
  registerStaticResource(server, 'config-help', configHelpResource);
  registerStaticResource(server, 'namespace-creation-guide', namespaceCreationGuideResource);
  registerStaticResource(server, 'search-optimization-guide', searchOptimizationGuideResource);
  registerStaticResource(server, 'data-organization-guide', dataOrganizationGuideResource);
  registerStaticResource(server, 'ai-answer-setup-guide', aiAnswerSetupGuideResource);

  registerTool(server, listNamespacesTool);
  registerTool(server, createNamespaceTool);
  registerTool(server, deleteNamespaceTool);
  registerTool(server, uploadTextTool);
  registerTool(server, uploadVectorsTool);
  registerTool(server, deleteDataTool);
  registerTool(server, getDataTool);
  registerTool(server, fetchTextDataTool);
  registerTool(server, uploadFileTool);
  registerTool(server, listFilesTool);
  registerTool(server, deleteFileTool);
  registerTool(server, searchTool);
  registerTool(server, answerTool);

  server.registerPrompt(
    searchOptimizationPrompt.name,
    {
      title: 'Search Optimization',
      description: searchOptimizationPrompt.description,
      argsSchema: z.object(searchOptimizationPrompt.argsSchema),
    },
    async (args) => searchOptimizationPrompt.handler(args)
  );

  server.registerPrompt(
    dataOrganizationPrompt.name,
    {
      title: 'Data Organization',
      description: dataOrganizationPrompt.description,
      argsSchema: z.object(dataOrganizationPrompt.argsSchema),
    },
    async (args) => dataOrganizationPrompt.handler(args)
  );

  server.registerPrompt(
    aiAnswerSetupPrompt.name,
    {
      title: 'AI Answer Setup',
      description: aiAnswerSetupPrompt.description,
      argsSchema: z.object(aiAnswerSetupPrompt.argsSchema),
    },
    async (args) => aiAnswerSetupPrompt.handler(args)
  );

  return server;
}

try {
  serveStdio(createServer);
  console.error(`Moorcheh MCP server ${SERVER_VERSION} started`);
} catch (error) {
  console.error('Fatal error in main():', error);
  process.exit(1);
} 