# swpm

A CLI wrapper around [winget](https://github.com/microsoft/winget-cli) that makes managing Windows software less painful. Interactive upgrades, config-based sync, no more copy-pasting long package IDs.

[中文说明](README.zh-CN.md)

## Features

- List installed packages
- Search the winget repository
- Install and uninstall packages (uninstall also supports interactive multi-select)
- Upgrade packages interactively (pick what you want with checkboxes)
- Export your setup to a YAML file
- Sync — install everything from a config file on a new machine

## Requirements

- **Windows 10 1809+** or **Windows 11**
- [App Installer (winget)](https://www.microsoft.com/p/app-installer/9nblggh4nns1) (pre-installed on Windows 11)
- **Node.js >= 18**

## Installation

```bash
npm install -g swpm
```

> **Windows only.** Installation will fail on macOS and Linux — swpm wraps winget, which is part of Windows.

## Usage

```bash
swpm list                          # show installed packages
swpm search vscode                 # search for a package
swpm install 7zip.7zip             # install by package ID
swpm uninstall 7zip.7zip           # uninstall by package ID
swpm uninstall                     # interactive uninstall (multi-select, unchecked by default)
swpm upgrade                       # interactive checkbox upgrade
swpm upgrade --all                 # upgrade everything
swpm upgrade 7zip.7zip             # upgrade a single package
swpm export                        # export to ./swpm-packages.yaml
swpm export ./my-config.yaml       # export to a custom path
swpm sync ./my-config.yaml         # install missing packages
swpm lang                          # change display language
```

### Export & Sync

Export saves your installed winget packages to a YAML file:

```yaml
packages:
  - 7zip.7zip
  - CoreyButler.NVMforWindows
  - Microsoft.VisualStudioCode
```

Run `swpm sync <file>` on another machine to install everything from that file. Missing packages are installed automatically, already-installed ones are skipped.

By default, the export selector pre-checks non-Microsoft packages and VS Code-related packages. Other Microsoft packages (OneDrive, .NET runtimes, Edge, etc.) are unchecked so you don't accidentally carry system components to another machine.

## Languages

```bash
swpm lang           # interactive language selector
SWPM_LANG=ja        # or set via environment variable
```

Supported: English (default), 简体中文, 繁體中文, 日本語, 한국어.

## Fixing winget

If winget stops working, run this in an administrator PowerShell window:

```powershell
Get-AppxPackage -AllUsers *DesktopAppInstaller* | Reset-AppxPackage
```

## License

MIT
