# swpm

一个基于 [winget](https://github.com/microsoft/winget-cli) 的 Windows 软件管理命令行工具。支持交互式批量升级、配置文件导入导出，不用再手动复制粘贴那些长长的包名了。

[English](README.md)

## 功能

- 列出已安装的软件包
- 搜索 winget 仓库
- 安装 / 卸载软件包（卸载支持交互式多选）
- 交互式升级（勾选想要的，跳过不需要的）
- 导出当前环境到 YAML 文件
- 同步 — 在新电脑上通过配置文件一键安装所有软件

## 环境要求

- **Windows 10 1809+** 或 **Windows 11**
- [App Installer (winget)](https://www.microsoft.com/p/app-installer/9nblggh4nns1)（Windows 11 已预装）
- **Node.js >= 18**

## 安装

```bash
npm install -g swpm
```

> **仅支持 Windows。** macOS 和 Linux 下安装会直接失败——swpm 封装的是 winget，Windows 专属。

## 用法

```bash
swpm list                          # 列出已安装软件
swpm search vscode                 # 搜索软件包
swpm install 7zip.7zip             # 通过包 ID 安装
swpm uninstall 7zip.7zip           # 通过包 ID 卸载
swpm uninstall                     # 交互式卸载（多选，默认不勾）
swpm upgrade                       # 交互式勾选升级
swpm upgrade --all                 # 一键升级全部
swpm upgrade 7zip.7zip             # 升级单个软件
swpm export                        # 导出到 ./swpm-packages.yaml
swpm export ./my-config.yaml       # 导出到指定路径
swpm sync ./my-config.yaml         # 安装配置文件中缺失的软件
swpm lang                          # 切换显示语言
```

### 导出与同步

导出命令会把当前环境已安装的 winget 包保存为 YAML 文件：

```yaml
packages:
  - 7zip.7zip
  - CoreyButler.NVMforWindows
  - Microsoft.VisualStudioCode
```

换了新电脑？运行 `swpm sync <配置文件>` 就能自动装上所有缺失的软件，已装好的会自动跳过。

导出时会弹出选择界面，默认勾选非微软软件和 VS Code 相关内容，其他微软软件（OneDrive、.NET 运行时、Edge 等）默认不勾，避免把系统组件带到别的机器上。

## 多语言

```bash
swpm lang            # 交互式语言选择
SWPM_LANG=ja         # 或通过环境变量设置
```

支持：English（默认）、简体中文、繁體中文、日本語、한국어。

## winget 异常修复

如果 winget 出了问题，在管理员 PowerShell 中运行：

```powershell
Get-AppxPackage -AllUsers *DesktopAppInstaller* | Reset-AppxPackage
```

## 许可证

MIT
