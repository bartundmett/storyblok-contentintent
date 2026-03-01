# Content-Intent Field Plugin for Storyblok

Schemas describe the *how*. Embeddings capture the *what*. This plugin adds the *why*.

A custom Storyblok field plugin that captures structured content-intent metadata alongside any story. It gives editors a standardized way to declare what a piece of content should achieve, who it targets, and how it should sound -- machine-readable, directly attached to the content.

## The Problem

We work with agents, vectorize content, and define schemas for structure. But the intent behind content -- the reason it exists -- lives in heads, briefings, and Slack messages. After two years, nobody remembers why a piece of content was created or who it was meant for.

If we want agents, MCPs, and vector search to actually deliver results, intent needs to be documented at the content level. Otherwise we're working with structure and data but without the *why* behind it.

And if we want to learn from existing content, we need to know not just what works, but whether the original plan behind it succeeded.

## The Solution

A few structured fields attached directly to the content:

| Field | Type | Description |
|-------|------|-------------|
| **Purpose** | Single select | `convert`, `inform`, `support`, `educate`, `engage` |
| **Audience** | Free-text tags | Persona tags describing who this content targets |
| **Funnel Stage** | Single select | `awareness`, `consideration`, `decision`, `retention` |
| **Tone** | Multi-select chips | `technical`, `casual`, `formal`, `persuasive`, `neutral` |
| **Constraints** | Free text | Any guidelines or constraints for this content |

No new system. No framework. Just knowledge that sticks to the content instead of disappearing.

## Data Model

Stored as a single JSON object via `setContent()`:

```json
{
  "purpose": "inform",
  "audience": ["developers", "technical decision makers"],
  "funnelStage": "consideration",
  "tone": ["technical", "neutral"],
  "constraints": "Keep under 1500 words, include code examples"
}
```

This data is available to agents, automations, and vector pipelines alongside the content itself.

## Development

```shell
npm run dev
```

Opens the Storyblok field plugin sandbox at `localhost:8080`.

## Build

```shell
npm run build
```

Produces a single JS bundle in `dist/` with inlined CSS (via `vite-plugin-css-injected-by-js`).

## Deploy

Issue a [personal access token](https://app.storyblok.com/#/me/account?tab=token), set the `STORYBLOK_PERSONAL_ACCESS_TOKEN` environment variable, and run:

```shell
npm run deploy
```

## Tech Stack

- Vue 3 + TypeScript + Vite
- `@storyblok/field-plugin` SDK
- `vite-plugin-css-injected-by-js` for iframe deployment
- Custom CSS matching Storyblok's teal/gray palette, no external UI libraries
