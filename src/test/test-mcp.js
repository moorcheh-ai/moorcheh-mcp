/**
 * Lists tools, prompts, and resources through the MCP client.
 */

import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const serverPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'server', 'index.js');

const expectedTools = [
  'list-namespaces',
  'create-namespace',
  'delete-namespace',
  'upload-text',
  'upload-vectors',
  'delete-data',
  'get-data',
  'fetch-text-data',
  'upload-file',
  'list-files',
  'delete-file',
  'search',
  'answer',
];

async function testMCPConnection() {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverPath],
    env: {
      ...process.env,
      MOORCHEH_API_KEY: process.env.MOORCHEH_API_KEY || 'test_api_key_placeholder',
    },
    stderr: 'inherit',
  });

  const client = new Client({ name: 'moorcheh-mcp-test', version: '2.0.0' });
  await client.connect(transport);

  try {
    const { tools } = await client.listTools();
    const { prompts } = await client.listPrompts();
    const { resources } = await client.listResources();
    const toolNames = tools.map((tool) => tool.name).sort();

    console.log(`Tools (${toolNames.length}): ${toolNames.join(', ')}`);
    console.log(`Prompts (${prompts.length}): ${prompts.map((prompt) => prompt.name).join(', ')}`);
    console.log(`Resources (${resources.length}): ${resources.map((resource) => resource.uri).join(', ')}`);

    const missing = expectedTools.filter((name) => !toolNames.includes(name));
    if (missing.length > 0 || prompts.length < 3 || resources.length < 7) {
      throw new Error(`Missing tools: ${missing.join(', ') || 'none'}; prompts=${prompts.length}; resources=${resources.length}`);
    }
  } finally {
    await client.close();
  }
}

const timeout = setTimeout(() => {
  console.error('Timed out waiting for MCP handshake');
  process.exit(1);
}, 20000);

testMCPConnection()
  .then(() => {
    clearTimeout(timeout);
    console.log('MCP server test completed successfully');
  })
  .catch((error) => {
    clearTimeout(timeout);
    console.error(`MCP server test failed: ${error.message}`);
    process.exit(1);
  });
