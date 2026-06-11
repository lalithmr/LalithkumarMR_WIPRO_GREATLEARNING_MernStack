# Day 6 Contact Manager Assignment

## Problem Summary
Build a basic Contact Manager application using TypeScript with the following features:

1. Add new contacts
2. View all contacts
3. Modify existing contacts
4. Delete contacts
5. Show errors when a contact does not exist
6. Show success messages when actions complete

## Files Included
- `contact-manager.ts`: TypeScript source with the `Contact` interface and `ContactManager` class
- `app.js`: Browser-ready JavaScript version used by the demo page
- `index.html`: UI for testing add, view, modify, and delete operations
- `styles.css`: Responsive styling for the application

## TypeScript Requirements Covered
### Interface
The `Contact` interface includes:
- `id`
- `name`
- `email`
- `phone`

### Class
The `ContactManager` class implements:
- `addContact(contact: Contact): string`
- `viewContacts(): Contact[]`
- `modifyContact(id: number, updatedContact: Partial<Contact>): string`
- `deleteContact(id: number): string`

## Error Handling
- Duplicate contact ids are rejected
- Updating a missing contact throws an error
- Deleting a missing contact throws an error
- UI forms show friendly feedback messages

## Testing
The demo includes:
- A live interface for manual testing
- A built-in test script button that runs add, view, modify, and delete scenarios
- A deliberate failing delete action to show error handling for a missing contact

## How To Run
Open `index.html` in a browser. The page is fully self-contained and does not need any external libraries.
