import { readContacts } from "../utils/readContacts.js";

export const countContacts = async () => {
  const contacts = await readContacts();
  const counts = contacts.length;
  return counts;
};

console.log(await countContacts());
