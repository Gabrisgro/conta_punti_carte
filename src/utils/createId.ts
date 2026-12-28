let counter = 0;

/** Id univoco sul dispositivo: basta per dati che restano locali. */
export function createId(): string {
  counter += 1;
  return [Date.now(), counter, Math.floor(Math.random() * 0xffffffff)].map((part) => part.toString(36)).join('-');
}
