export const now = () => new Date().toISOString();
export const encode = (value: unknown) => JSON.stringify(value);
export const decode = <T>(value: string): T => JSON.parse(value) as T;
