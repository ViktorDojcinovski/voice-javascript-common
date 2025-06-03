declare const normalizePhone: (phone: string, defaultCountry?: string) => import("libphonenumber-js").E164Number | null;
export { normalizePhone };
