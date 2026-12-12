// English uses the displayed copy as most translation keys. Store those
// strings once in the bundle, while keeping the authored JSON and the runtime
// resource dictionary unchanged (including explicit translations).
module.exports = function compactLocaleLoader(source) {
  this.cacheable?.();
  const identities = [];
  const translations = [];
  for (const [key, value] of Object.entries(JSON.parse(source))) {
    // The provider loads literal English phrases alongside the workbench.
    // Named keys and explicit translations are needed even during bootstrap.
    if (key === value) {
      if (this.resourceQuery !== "?bootstrap") identities.push(key);
    } else if (this.resourceQuery !== "?phrases") {
      translations.push([key, value]);
    }
  }
  return `module.exports = Object.fromEntries([
    ...${JSON.stringify(identities)}.map(key => [key, key]),
    ...${JSON.stringify(translations)}
  ]);`;
};
