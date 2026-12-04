# Kiro for OpenCode V2

**Use the models in your Kiro account without leaving OpenCode.** Sign in with the official Kiro CLI, pick a `kiro-auth/` model in OpenCode, and keep working with your usual tools and permission prompts. Responses stream into the conversation as they arrive.

[Quick start](#quick-start) · [How it works](#how-it-works) · [Source code](https://github.com/CesarOG/opencode-kiro-auth-v2/tree/main/src) · [Report an issue](https://github.com/CesarOG/opencode-kiro-auth-v2/issues)

## Quick start

You'll need OpenCode V2 and the [official Kiro CLI](https://kiro.dev/cli/) installed on the machine running the OpenCode server. If you already use Kiro CLI, `kiro-cli whoami` should recognize your account. Otherwise, run `kiro-cli login` first.

**Install the plugin with one command:**

```sh
opencode plugin add 'github:CesarOG/opencode-kiro-auth-v2#install'
```

The `install` branch contains the prebuilt plugin. OpenCode downloads it and registers it globally; you don't need to clone the repo, install Bun, or edit JSON. If another installation already registers the `kiro-auth` provider, remove its configuration entry before enabling this one.

**Try it on a real file.** From a project that has a `README.md`, run:

```sh
opencode run --model kiro-auth/claude-opus-5-5 "Read README.md and summarize this project in one sentence."
```

OpenCode should show a file read followed by the model's answer. To find other model IDs, run `opencode models` and look for `kiro-auth/`. The catalog includes Claude Opus, Sonnet and Haiku, alongside other models offered through Kiro. Listing a model does not grant access to it: availability and usage charges follow your Kiro account and plan.

## How it works

- **Sign-in stays with Kiro CLI.** The V2 plugin launches `kiro-cli` using your existing login. You don't paste a Kiro token or API key into the plugin. The OpenCode server must be able to find `kiro-cli` on its `PATH`.
- **OpenCode executes the tools.** The CLI runs in a temporary workspace with its own tools disabled. When the model asks to read a file or run a command, the plugin returns that request to OpenCode, where your configured permissions apply.
- **Know where the data goes.** The bridge listens on loopback and authenticates requests with a per-instance secret. It passes the chat history, including tool results, to the CLI over standard input. Kiro processes the model request; inference is not local.

You can inspect both the [provider entry point](https://github.com/CesarOG/opencode-kiro-auth-v2/blob/main/src/server-v2.ts) and the [CLI transport](https://github.com/CesarOG/opencode-kiro-auth-v2/blob/main/src/cli-transport.ts), or review the [exact bundle OpenCode installs](https://github.com/CesarOG/opencode-kiro-auth-v2/blob/install/server.js).

## What has been verified

| Check | Result |
| --- | --- |
| Clean installation | The public GitHub install command registered the provider and exposed `kiro-auth/claude-opus-5-5` on OpenCode 2.4.4. |
| End-to-end generation | Claude Opus 5.5 returned a response through OpenCode using Kiro CLI 3.8.1. |
| Tool execution | OpenCode read a temporary file and the model returned its exact contents. |
| Cancellation | In a transport test, cancelling the response terminated the CLI child process. |

The V2 transport supports **text conversations and tool calls**. It does not support image or PDF attachments, rotate between Kiro accounts, or verify every catalog model against your subscription.

## Troubleshooting and removal

- **No `kiro-auth/` models?** Run `opencode plugin list`, then `/reload` in an open session and check `opencode models` again.
- **Models appear, but a request fails?** Run `kiro-cli whoami` under the same OS user as the OpenCode server. For the example above, try `kiro-cli chat --model claude-opus-5.5` directly. Note the CLI's dotted model ID versus OpenCode's `kiro-auth/claude-opus-5-5`.
- **Want to uninstall?** Run `opencode plugin remove 'github:CesarOG/opencode-kiro-auth-v2#install'`.

If the same model works in Kiro CLI but fails in OpenCode, [open an issue](https://github.com/CesarOG/opencode-kiro-auth-v2/issues/new) with both version numbers, the model ID and the error message. Leave out tokens and private chat or project content.

## Project and license

Kiro for OpenCode V2 is an independent community project licensed under [GPL-3.0-or-later](https://github.com/CesarOG/opencode-kiro-auth-v2/blob/main/LICENSE). It is not affiliated with or endorsed by AWS, Kiro, or OpenCode.

**Acknowledgment:** [`sunerpy/opencode-kiro-auth`](https://github.com/sunerpy/opencode-kiro-auth) provided the starting point for this project.
