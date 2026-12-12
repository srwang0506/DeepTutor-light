declare module "*.json?bootstrap" {
  const translations: Record<string, string>;
  export default translations;
}

declare module "*.json?phrases" {
  const phrases: Record<string, string>;
  export default phrases;
}
