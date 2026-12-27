# Design2Code Studio — Phase 1 / Task 1

A lightweight Tauri 2 + Rust desktop shell with React, strict TypeScript, Vite, Tailwind CSS v4, Zustand and lucide-react. Only the application foundation is implemented. Project workflows and editors are intentionally not included.

## Windows 10 development prerequisites

- Node.js 22 LTS or later, npm
- Rust (rustup, stable MSVC toolchain)
- Microsoft C++ Build Tools (Desktop development with C++)
- Microsoft Edge WebView2 Runtime (normally present on Windows 10)

## Install and run

```powershell
npm install
npm run typecheck
npm run tauri dev
```

Frontend-only preview: `npm run dev` (opens on http://127.0.0.1:1420). Production frontend check: `npm run build`. Windows package: `npm run tauri build` on Windows with Rust prerequisites.

## Architecture

- `src/app`: root and screen selection
- `src/components`: reusable button and desktop shell
- `src/features/welcome`: foundation landing screen, not full welcome workflow
- `src/stores`: minimal Zustand screen, initialization and notification state
- `src/types`, `src/constants`, `src/styles`: shared contracts and design tokens
- `src-tauri`: minimal Rust host and Tauri 2 configuration

Tailwind v4 uses CSS-first design tokens and the Vite plugin. No Tailwind JS config or PostCSS config is needed.

## Security and scope

No filesystem/shell plugins, no arbitrary Tauri commands, no accounts, no external API calls, no background preview server, and no Monaco. The Vite server is development-only. Project buttons are disabled until their actual workflows are built. The settings icon shows a notification rather than pretending to open settings.

## Validation

Run `npm run typecheck`, `npm run build`, `npm ls --depth=0`, and `npm run tauri build` on a Windows computer. Rust compilation requires the Rust/MSVC toolchain.

Windows icon assets: generated with Microsoft Copilot. The icon is in `src-tauri/icons/`.

## Phase 1 / Task 2

- First launch with no local history shows Welcome. If real `.d2c` file selections were recorded previously, startup shows Dashboard.
- The native file chooser uses only Tauri dialog `allow-open`. It records the selected path as local metadata; it **does not deserialize or validate the contents** of `.d2c` files. Project creation and opening are entry points only until Task 3.
- Dashboard search, sorting, favorites and grid/list view operate on local metadata. The displayed dates refer to when paths were added to history, not filesystem modification times.
- Local history is stored in WebView localStorage. This is a temporary foundation, not the future project persistence system. Back up important project files independently.
- A corrupt history record is ignored safely and a warning is shown. No automatic destructive migration is attempted.
- Only the native dialog plugin was added; no filesystem or shell permissions were enabled.

### Update from Task 1 on Windows

Back up your current project folder first. Copy the updated source files over your existing `E:\Projects\Design2Code-Studio` without deleting `node_modules` or `src-tauri\target`, then run:

```powershell
npm install
npm run typecheck
npm run build
npm run tauri dev
```

Tauri native dialog requires the added Rust and npm plugin. Running `npm run dev` in a browser cannot display the native picker and will explain that limitation.
