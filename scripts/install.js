if (process.platform !== "win32") {
  console.error("swpm only works on Windows. It wraps winget, which is a Windows-only package manager.");
  process.exit(1);
}
