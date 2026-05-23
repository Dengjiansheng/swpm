import fs from "fs";
import path from "path";
import chalk from "chalk";
import yaml from "js-yaml";
import { listInstalled, resolveTruncatedId } from "../winget/client";
import { spinner } from "../ui/spinner";

export async function exportCommand(output: string | undefined): Promise<void> {
  const filePath = path.resolve(output || "swpm-packages.yaml");

  spinner.start("正在获取已安装的软件...");
  let packages;
  try {
    packages = listInstalled();
  } catch (err: any) {
    spinner.stop();
    console.error(chalk.red(`✗ 获取软件列表失败: ${err.message}`));
    process.exit(1);
  }
  spinner.stop();

  // Only include winget-managed packages (exclude ARP with \\, MSIX prefix, etc.)
  const wingetPkgs = packages.filter(
    (p) => p.id && !p.id.includes("\\") && !p.id.startsWith("MSIX\\")
  );

  // Resolve truncated IDs (ending with …)
  const truncated = wingetPkgs.filter((p) => p.id.endsWith("…"));
  if (truncated.length > 0) {
    console.log(chalk.gray(`正在解析 ${truncated.length} 个被截断的 ID...`));
  }
  const resolved: string[] = [];
  for (const pkg of wingetPkgs) {
    if (pkg.id.endsWith("…")) {
      resolved.push(resolveTruncatedId(pkg));
    } else {
      resolved.push(pkg.id);
    }
  }

  const ids = [...new Set(resolved)].sort();
  const data = { packages: ids };
  fs.writeFileSync(filePath, yaml.dump(data, { lineWidth: -1 }), "utf-8");

  console.log(chalk.green(`\n✓ 已导出 ${ids.length} 个软件到 ${filePath}\n`));
}
