"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizePhone = void 0;
const libphonenumber_js_1 = require("libphonenumber-js");
const normalizePhone = (phone, defaultCountry = "US") => {
    const phoneNumber = (0, libphonenumber_js_1.parsePhoneNumberFromString)(phone, defaultCountry);
    return (phoneNumber === null || phoneNumber === void 0 ? void 0 : phoneNumber.isValid()) ? phoneNumber.number : null; // returns E.164 or null
};
exports.normalizePhone = normalizePhone;
