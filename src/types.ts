export interface PackageInfo {
  id: string;
  name: string;
  version: string;
  available?: string;
  source: string;
}

export interface UpgradeResult {
  id: string;
  name: string;
  oldVersion: string;
  newVersion: string;
  success: boolean;
  error?: string;
}

export interface CommandResult<T> {
  success: boolean;
  data: T;
  error?: string;
}
