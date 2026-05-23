# swpm

A Windows package manager CLI built on top of [winget](https://github.com/microsoft/winget-cli). Provides a fast, user-friendly interface for managing software with batch upgrade, export, and sync support.

[中文说明](README.zh-CN.md)

## Features

- **List** installed packages
- **Search** the winget repository
- **Install / Uninstall** packages
- **Batch upgrade** with interactive checkbox selection
- **Export** installed packages to a YAML config file
- **Sync** — install missing packages from a config file

## Requirements

- **Windows 10 1809+** or **Windows 11**
- [App Installer (winget)](https://www.microsoft.com/p/app-installer/9nblggh4nns1) — pre-installed on most Windows 11 systems
- **Node.js >= 18**

## Installation

```bash
npm install -g swpm
```

## Usage

```bash
# List installed software
swpm list

# Search for a package
swpm search vscode

# Install a package (use the exact package ID)
swpm install 7zip.7zip

# Uninstall a package
swpm uninstall 7zip.7zip

# Interactive upgrade — select which packages to upgrade
swpm upgrade

# Upgrade all packages at once
swpm upgrade --all

# Upgrade a single package
swpm upgrade 7zip.7zip

# Export installed packages to a config file
swpm export
swpm export ./my-packages.yaml

# Sync — install missing packages from a config file
swpm sync ./my-packages.yaml
```

### Export format

```yaml
packages:
  - 7zip.7zip
  - CoreyButler.NVMforWindows
  - Microsoft.VisualStudioCode
```

The export command opens an interactive selector. Non-Microsoft packages and VS Code-related packages are checked by default; other Microsoft packages are unchecked. You can adjust the selection before writing the file.

## Fixing winget issues

If winget's core functionality is broken, run this in PowerShell as administrator:

```powershell
Get-AppxPackage -AllUsers *DesktopAppInstaller* | Reset-AppxPackage
```

## License

MIT
