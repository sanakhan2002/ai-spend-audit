import { v4 as uuidv4 } from "uuid";

export function generateShareId() {
  return uuidv4().slice(0, 8);
}