import CryptoJS from "crypto-js";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const encrypt = (text, password) => {
  return CryptoJS.AES.encrypt(text, password).toString();
};

export const decrypt = (encryptedText, password) => {
  const bytes = CryptoJS.AES.decrypt(encryptedText, password);

  return bytes.toString(CryptoJS.enc.Utf8);
};

export const hashPin = (pin) => {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(pin, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
};

export const verifyPin = (pin, storedPin) => {
  if (!storedPin?.startsWith("scrypt$")) return pin === storedPin;

  const [, salt, storedHash] = storedPin.split("$");
  if (!salt || !/^[a-f0-9]{128}$/i.test(storedHash || "")) return false;

  const actualHash = scryptSync(pin, salt, 64);
  return timingSafeEqual(actualHash, Buffer.from(storedHash, "hex"));
};
