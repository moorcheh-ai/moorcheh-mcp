# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.1]

### Changed
- `upload-file` follows the public pre-signed upload limit of 5GB (the old 10MB API Gateway cap does not apply). The upload URL still expires in 15 minutes. See [Upload File](https://docs.moorcheh.ai/api-reference/files/upload-file-url).

## [2.0.0]

### Changed
- Moved from MCP TypeScript SDK v1 (`@modelcontextprotocol/sdk` 1.25.2) to v2 (`@modelcontextprotocol/server` 2.5.0). The process now starts with `serveStdio`, so one server speaks both the 2025 protocol and the 2026-07-28 revision.
- Requires Node.js 20 or newer (the v2 SDK requirement). Zod is now v4.
- Resource reads return standard MCP `contents`. The previous `server.resource(uri, description, mimeType, handler)` call shape did not match the SDK.

### Added
- `fetch-text-data` now follows the public API cursor: optional `limit` (1–100) and `next_token` from `pagination.next_token`.
- `answer` now accepts `structured_response` (`enabled`, optional `schema`, `tool_name`, `tool_description`) and surfaces `structured_data` when the API returns it. See [Generate AI Answer](https://docs.moorcheh.ai/api-reference/ai/generate).
- `get-data` enforces the public API limit of 1–100 document IDs per request.

## [1.3.4]

### Added
- **`fetch-text-data`** MCP tool: `GET /v1/namespaces/{namespace_name}/documents/fetch-text-data` to list stored text/summary chunks (up to 100 items per request; text namespaces only). See [Fetch Text Data](https://docs.moorcheh.ai/api-reference/data/fetch-text-data).
- **`list-files`** MCP tool: `GET /v1/namespaces/{namespace_name}/list-files` to list raw file objects in document storage (S3). See [List Files](https://docs.moorcheh.ai/api-reference/files/list-files).
- **`delete-file`** MCP tool: `DELETE /v1/namespaces/{namespace_name}/delete-file` with JSON body `file_name` and/or `file_names` (snake_case). See [Delete File](https://docs.moorcheh.ai/api-reference/data/delete-file).

### Removed
- MCP resource `moorcheh://namespace/{namespace_name}` that called undocumented/non-working `GET /v1/namespaces/{namespace_name}`. Use **`list-namespaces`** (or `moorcheh://docs/namespaces`) for per-namespace metadata from `GET /v1/namespaces`.

## [1.3.3]

### Changed
- Refreshed supported AI model IDs and descriptions in the `answer` tool schema and README to match Moorcheh docs ([API reference — Available Models](https://docs.moorcheh.ai/api-reference/ai/generate#available-models))

## [1.3.2]

### Changed
- Aligned API request/response field naming with Moorcheh API snake_case conventions
  - Updated answer fields to use `ai_model`, `chat_history`, `header_prompt`, and `footer_prompt`
  - Updated namespace response handling to use `created_at` and `item_count`
- Improved endpoint alignment with current Moorcheh API reference
  - Updated file upload flow to use pre-signed URL (`/upload-url`) and direct PUT upload
  - Added support for both delete endpoints via `data_type` (`documents` and `vectors`)
  - Updated answer tool defaults/fields (`top_k` default and `type: "text"` support)
- Updated examples and docs snippets to use `x-api-key` (lowercase) and snake_case keys

## [1.3.1]

### Security
- Fixed high severity vulnerabilities in dependencies
  - Updated `@modelcontextprotocol/sdk` from `^1.17.0` to `^1.25.2` (fixes ReDoS vulnerability GHSA-8r9q-7v3j-jr4g and DNS rebinding protection issue)
  - Updated `axios` from `^1.11.0` to `^1.12.0` (fixes DoS vulnerability GHSA-4hjh-wcwx-xvwj)
  - Fixed transitive dependency vulnerabilities in `body-parser` and `qs`

## [1.3.0]

### Added
- File upload endpoint (`upload-file` tool)
  - Supports direct file uploads to text-type namespaces
  - Supported file types: `.pdf`, `.docx`, `.xlsx`, `.json`, `.txt`, `.csv`, `.md` (max 10MB)

### Changed
- Updated supported Bedrock models list
  - Added new model entries and updated model descriptions

## [1.2.2]

### Changed
- Package Name: Updated to `@moorchehai/mcp` for official Moorcheh organization
- Package Structure: Configured for npm registry publishing

### Added
- NPX Support: Added CLI wrapper for seamless `npx -y @moorchehai/mcp` execution
- CLI Features: Added help, version commands and API key validation

### Improved
- User Experience: Improved error messages and installation guidance

## [1.2.1]

### Added
- NPX Support: Added CLI wrapper for seamless `npx -y @moorcheh/mcp` execution
- CLI Features: Added help, version commands and API key validation

### Changed
- Package Structure: Configured for npm registry publishing as `@moorcheh/mcp`

### Improved
- User Experience: Improved error messages and installation guidance

## [1.2.0]

### Added
- New tool: `get-data` to fetch documents by ID from text namespaces (POST /namespaces/{name}/documents/get)

### Changed
- Reliability: Static documentation resources to avoid invalid URI errors in MCP clients
- Windows compatibility: Use ';' for command chaining in PowerShell
- Stability: Ensured stdout handling respects MCP JSON-RPC framing

## [1.1.0]

### Added
- Comprehensive argument schemas with Zod validation

### Changed
- Enhanced prompt system with dynamic content generation
- Improved search optimization, data organization, and AI answer setup prompts
- Updated prompt registration to use new MCP SDK signature
- Better user guidance and interactive prompt responses

## [1.0.0]

### Added
- Initial release with MCP server functionality
- Support for text and vector operations
- AI-powered answer generation
- Comprehensive documentation
