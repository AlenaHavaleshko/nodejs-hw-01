import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";

export const removeAllContacts = async () => {
 const contacts = await readContacts();
 contacts.splice(0, contacts.length);
 await writeContacts(contacts);
};

removeAllContacts();
