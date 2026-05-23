# swpm

基于 [winget](https://github.com/microsoft/winget-cli) 的 Windows 软件包管理器 CLI。提供快速友好的批量升级、导出、同步功能。

[English](README.md)

## 功能

- **列出** 已安装软件
- **搜索** winget 仓库
- **安装 / 卸载** 软件包
- **批量升级** — 交互式复选框选择
- **导出** 已安装包到 YAML 配置文件
- **同步** — 根据配置文件安装缺失的软件

## 环境要求

- **Windows 10 1809+** 或 **Windows 11**
- [App Installer (winget)](https://www.microsoft.com/p/app-installer/9nblggh4nns1) — 大部分 Windows 11 已预装
- **Node.js >= 18**

## 安装

```bash
npm install -g swpm
```

## 用法

```bash
# 列出已安装软件
swpm list

# 搜索软件
swpm search vscode

# 安装软件（使用精确的软件包 ID）
swpm install 7zip.7zip

# 卸载软件
swpm uninstall 7zip.7zip

# 交互式升级 — 选择要升级的软件
swpm upgrade

# 一键升级全部
swpm upgrade --all

# 升级指定软件
swpm upgrade 7zip.7zip

# 导出已安装软件列表到配置文件
swpm export
swpm export ./my-packages.yaml

# 同步 — 根据配置文件安装缺失的软件
swpm sync ./my-packages.yaml
```

### 导出格式

```yaml
packages:
  - 7zip.7zip
  - CoreyButler.NVMforWindows
  - Microsoft.VisualStudioCode
```

导出命令会打开交互式选择界面。非微软软件和 VS Code 相关软件默认勾选，其他微软软件默认不勾选，可自由调整后确认导出。

## winget 异常修复

如果 winget 基本功能损坏，在 PowerShell（管理员）中运行：

```powershell
Get-AppxPackage -AllUsers *DesktopAppInstaller* | Reset-AppxPackage
```

## 许可证

MIT
