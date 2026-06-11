// 1. Define Interface
export interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string;
}

// 2. Implement Class
export class ContactManager {
    // Stores the list of contacts
    private contacts: Contact[] = [];

    // Method to add a new contact
    addContact(contact: Contact): void {
        if (contact.id <= 0) {
            console.error(`[Error] Addition failed: Contact ID must be a positive number.`);
            return;
        }

        const exists = this.contacts.find((c) => c.id === contact.id);
        if (exists) {
            console.error(`[Error] Addition failed: Contact with ID ${contact.id} already exists.`);
            return;
        }
        this.contacts.push(contact);
        console.log(`[Success] Contact '${contact.name}' added successfully.`);
    }

    // Method to view all contacts
    viewContacts(): Contact[] {
        console.log("\n--- Contact List ---");
        if (this.contacts.length === 0) {
            console.log("No contacts available.");
        } else {
            this.contacts.forEach((c) => {
                console.log(`[ID: ${c.id}] Name: ${c.name} | Email: ${c.email} | Phone: ${c.phone}`);
            });
        }
        return this.contacts;
    }

    // Method to modify an existing contact using Partial<Contact>
    modifyContact(id: number, updatedContact: Partial<Contact>): void {
        const index = this.contacts.findIndex((c) => c.id === id);
        
        // Error handling if contact does not exist
        if (index === -1) {
            console.error(`[Error] Modification failed: Contact with ID ${id} does not exist.`);
            return;
        }

        // Merge existing contact data with updated fields
        this.contacts[index] = { ...this.contacts[index], ...updatedContact };
        console.log(`[Success] Contact with ID ${id} modified successfully.`);
    }

    // Method to delete a contact
    deleteContact(id: number): void {
        const index = this.contacts.findIndex((c) => c.id === id);
        
        // Error handling if contact does not exist
        if (index === -1) {
            console.error(`[Error] Deletion failed: Contact with ID ${id} does not exist.`);
            return;
        }

        const deletedContact = this.contacts.splice(index, 1);
        console.log(`[Success] Contact '${deletedContact[0].name}' deleted successfully.`);
    }
}

// 4. Testing Script

console.log("      Testing Contact Manager App         ");

const myManager = new ContactManager();

// Test: Add Contacts
myManager.addContact({ id: 1, name: "LK", email: "lk@example.com", phone: "1234567890" });
myManager.addContact({ id: 2, name: "MR", email: "mr@example.com", phone: "1234567890" });

// Test: View Contacts
myManager.viewContacts();

// Test: Modify Contact (Valid)
myManager.modifyContact(1, { phone: "5550001111", email: "lk@newdomain.com" });

// Test: Modify Contact (Invalid ID)
myManager.modifyContact(99, { name: "Ghost User" });

// Test: View Contacts After Modification
myManager.viewContacts();

// Test: Delete Contact (Valid)
myManager.deleteContact(2);

// Test: Delete Contact (Invalid ID)
myManager.deleteContact(99);

// Test: View Contacts After Deletion
myManager.viewContacts();
