---
title: Set up providers
description: Add model providers and transcription providers to your Cilica server, price their use in credits, and understand what passes through the server.
---

A Cilica server can lend its own provider keys to the people on it. You add a provider once, with your key, and people pick "this server" in the app instead of bringing a key of their own. Both kinds of provider are optional.

- **Model providers** let Cilica, the assistant in the app, use models through your server. The dashboard calls these AI providers.
- **Transcription providers** let the app transcribe meetings in the cloud through your server.

Without them, people can still use their own keys and transcribe on their own devices.

## What passes through the server

Read this before you add a provider. These two features are exceptions to end-to-end encryption, and the people on your server should know.

- **Prompts and replies** pass through the server's memory in the clear on their way to and from the model provider. They contain whatever note text Cilica sends to the model.
- **Audio and transcripts** pass through the server's memory in the clear on their way to and from the transcription provider.
- **The server does not store or log any of it.** Nothing is written to the database, the job queue, a cache, the log or the audit log.
- **The provider sees it**, under your account with that provider. Its terms and retention apply.
- **What the server keeps** is a usage record: the account, the model or provider, the number of tokens or seconds, the credits, and the time.

:::flow
laptop | The app | A person picks "this server"
> Prompts or audio, in the clear
server | Your server | Passes it on and stores none of it
> Under your provider account
plug | The provider | Its terms and retention apply
:::

Each person chooses in the app whether to use the server for these. Notes that are never sent to a model, and meetings transcribed on the device, never leave end-to-end encryption.

## Add a model provider

### Kinds

| Kind | Dashboard name | Address | Key |
| --- | --- | --- | --- |
| `anthropic` | Anthropic | Leave empty for `https://api.anthropic.com`. | Required. |
| `openai_compat` | OpenAI-compatible service | Required. The API root, ending in `/v1`. | Optional. |
| `ollama` | Ollama | Leave empty for `http://localhost:11434/v1`. | Not needed for a local Ollama. |

### Add the provider

1. In the dashboard, open Services, then the AI section.
2. Under **AI providers**, select **Add a provider**.
3. Choose the **Service** and give it a **Name**.
4. Fill in **Address** if the kind needs one.
5. Paste the **API key**. It is encrypted at rest and never shown again after saving. The list shows only its last four characters.
6. Save. The dashboard may ask you to confirm it is you first.
7. Open the provider's menu and choose **Test connection**.

> **Note:** If the server runs in Docker, `localhost` means the container, not the machine. For Ollama on the same machine, enter an address the container can reach, such as the host's address on the Docker network, ending in `/v1`.

### Offer a model

A provider does nothing until you offer at least one model through it.

1. Under **AI models**, select **Offer a model**.
2. Fill in the fields.

   | Field | What to enter |
   | --- | --- |
   | Provider | The provider this model belongs to. |
   | ID apps send | The model's public name on your server. It cannot change later. Use letters, numbers, dots, colons, slashes and hyphens. |
   | Upstream model | What the provider calls the model. |
   | Display name | The name people see in the app. |
   | Input credits per million tokens | The price of input, in credits. |
   | Output credits per million tokens | The price of output, in credits. |
   | Context window | In tokens. Leave empty if unknown. |
   | Order | Lower numbers are listed first. |

3. Save.

The app lists a model only when the model is on, its provider is on, and the provider has the key it needs. Changes reach the app within a few seconds.

### Credits

Credits are your own unit. They price each request against the `aiCreditsPerMonth` quota in a person's plan.

```text
credits = (input tokens × input price + output tokens × output price) ÷ 1,000,000, rounded up
```

For example, with an input price of 3 and an output price of 15, a request with 10,000 input tokens and 2,000 output tokens costs (30,000 + 30,000) ÷ 1,000,000 = 0.06, which rounds up to 1 credit.

- If your plans have no credit quota, the prices only affect what the usage reports show.
- A reply that is stopped early is still metered. Providers bill for what they generated, so the server estimates the tokens when the provider did not report them.
- Remote scheduled tasks use the same models, and their use is metered to the task's owner.

### Limits

These are fixed in the server and cannot be changed.

| Limit | Value |
| --- | --- |
| Requests per account | 60 a minute |
| Requests in progress per account | 4 |
| Request size | 32 MiB |
| Wait for a streamed reply to start | 60 seconds |
| Whole request | 15 minutes |

### No failover

Each model belongs to exactly one provider. When that provider fails, requests for its models fail. Nothing is retried on another provider.

After 5 failures in a row, the server stops calling that provider for 30 seconds and answers straight away with an error, so people are not left waiting. Then it tries again.

If the provider refuses your key, the person sees an error that tells them to contact the server's admin. Replace the key from the provider's menu with **Replace key…**.

### Tools the provider would run are refused

Cilica's assistant runs its tools in the app, on the person's computer. Requests that ask the provider to run tools on its own side are refused. That covers provider-run tool types, and the request fields `mcp_servers`, `container` and `web_search_options`.

Those tools cost money that token counts do not measure, and they could reach other addresses using your key.

## Add a transcription provider

### Kinds

| Kind | Dashboard name | How audio is sent | Address |
| --- | --- | --- | --- |
| `soniox` | Soniox | Live stream | Leave empty for the standard one. |
| `deepgram` | Deepgram | Live stream | Leave empty for the standard one. |
| `assemblyai` | AssemblyAI | Live stream | Leave empty for the standard one. |
| `openai` | OpenAI | One file per utterance | Leave empty for the standard one. |
| `openai_compat` | OpenAI-compatible service | One file per utterance | Required. The service's API root. |

Live streams use a WebSocket through the server, so your reverse proxy must pass WebSocket upgrades on `/api/v1/transcribe/stream`. See [Reverse proxy](/docs/self-hosting/reverse-proxy/).

### Add the provider

1. In the dashboard, open Services, then the Transcription section.
2. Select **Add a provider**.
3. Fill in the fields.

   | Field | What to enter |
   | --- | --- |
   | Service | The kind of provider. |
   | Name | The name shown to people. The app uses it when it asks for consent to send audio. |
   | Address | Only if the kind needs one, or you use a non-standard address. |
   | Model | Leave empty to use the service's default. Required for an OpenAI-compatible service. |
   | API key | Encrypted at rest and never shown again after saving. |
   | Credits per hour | Recorded with usage for billing. Leave empty to record none. |
   | Streams at once | A cap on open streams across the server. Keep it below the provider's own limit. Leave empty for no cap. |
   | On | Whether the provider is in use. |

4. Save, then choose **Test connection** from the provider's menu.

### One default

Exactly one provider is the default, and that is where everyone's audio goes. The first provider you add becomes the default. To change it, choose **Make default** on another provider.

There is no per-person choice of server provider. In the app, a person chooses between the server, their own key and on-device transcription. See [Transcription](/docs/using/transcription/).

Removing a provider stops new streams at once. Streams already open finish.

### Limits

| Limit | Value |
| --- | --- |
| Open streams per account | 2, which is one for each side of a call |
| Stream starts and file uploads per account | 120 a minute |
| One uploaded file | 25 MiB, with up to 120 seconds for the provider to answer |
| Open streams per provider | Your **Streams at once** value, if set |

A stream that starts within a person's quota is never cut off when it runs over. The next one is refused.

## Provider addresses

The server checks a provider's address when you save it and again on every call.

- A provider on the public internet must use `https` (or `wss` for streams).
- A provider on a private network, such as Ollama on your own machine, is allowed by default and may use plain `http`. Set `CILICA_PROVIDERS_ALLOW_PRIVATE=false` to refuse private addresses.
- The server never follows redirects from a provider.
- An address cannot contain a user name, a password, a query or a fragment.

## Usage metering

The server keeps a ledger of metered use. It holds what was used and what it cost, never content.

| Feature | What is counted | Quota it counts against |
| --- | --- | --- |
| Models | Tokens, priced in credits per model | `aiCreditsPerMonth`, in credits |
| Transcription | Seconds of audio. Credits too, if you set **Credits per hour**. | `transcriptionSecondsPerMonth`, in seconds |

- Periods are calendar months in UTC.
- A request that is admitted always finishes, even if it crosses the quota. Requests that arrive together near the limit can all finish, so use can end a little over.
- From 80% of a quota, the app is told so it can warn the person.
- The server can send a webhook when an account reaches 80% and 100% of a quota. See [Management API](/docs/self-hosting/management-api/).
- Usage by day and by account is on the dashboard's Insights page, and in the management API for a billing service to read.

Set the quotas themselves in plans. See [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/).

## Related

- [Sign-up and plans](/docs/self-hosting/sign-up-and-plans/)
- [Optional parts](/docs/self-hosting/optional-parts/)
- [Security model](/docs/self-hosting/security-model/)
- [Models and keys](/docs/using/models-and-keys/)

<!-- CHECK: the Ollama-in-Docker note does not name a concrete address (such as host.docker.internal) because none is in the sources and it differs by platform. Add a tested example. -->
<!-- CHECK: the Services page section names. The page says "the AI section" and "the Transcription section" (section titles "AI" and "Transcription" in the dashboard source, with panels "AI providers", "AI models" and "Transcription providers"). Confirm against the running dashboard. -->
<!-- CHECK: "The dashboard may ask you to confirm it is you first" when saving a provider with a key (setting a key is a step-up operation). Confirm whether creating a provider with a key triggers it, or only "Replace key…". -->
<!-- CHECK: the credits worked example is arithmetic from the formula in docs/gateways-and-tasks.md with made-up prices. Confirm it is acceptable as an illustration. -->
<!-- CHECK: "Requests that ask the provider to run tools on its own side are refused" covers tool types other than `custom` and `function`. Confirm the wording is clear enough for admins. -->
<!-- CHECK: "The name shown to people. The app uses it when it asks for consent to send audio" is from the capabilities document naming the provider for the app's consent text. Confirm the app shows the admin's Name, not the service kind. -->
<!-- CHECK: "From 80% of a quota, the app is told so it can warn the person" (header `x-cilica-usage-warning`, `usageWarningPercent`). Confirm the app shows a warning. -->
<!-- CHECK: "Changes reach the app within a few seconds" combines the server's 5-second provider cache with the app refreshing its list. Confirm the app side. -->
<!-- CHECK: the OpenAI transcription default model name is not stated (constant OPENAI_DEFAULT_MODEL was not read). -->
<!-- CHECK: "Streams at once: a cap on open streams across the server". With several nodes this holds only with Valkey. Confirm the wording for single-node installs. -->
<!-- CHECK: links to /docs/using/transcription/ and /docs/using/models-and-keys/ assume those pages describe choosing "this server" in the app. -->
