class ContactManager {
  constructor() {
    this.contacts = [];
  }

  addContact(contact) {
    if (contact.id <= 0) {
      throw new Error("Contact ID must be a positive number.");
    }

    const exists = this.contacts.find((item) => item.id === contact.id);

    if (exists) {
      throw new Error("Contact already exists.");
    }

    this.contacts.push(contact);
    return "Contact added successfully.";
  }

  viewContacts() {
    return this.contacts;
  }

  modifyContact(id, updatedContact) {
    const contact = this.contacts.find((item) => item.id === id);

    if (!contact) {
      throw new Error("Contact not found.");
    }

    if (updatedContact.name) {
      contact.name = updatedContact.name;
    }

    if (updatedContact.email) {
      contact.email = updatedContact.email;
    }

    if (updatedContact.phone) {
      contact.phone = updatedContact.phone;
    }

    return "Contact modified successfully.";
  }

  deleteContact(id) {
    const index = this.contacts.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error("Contact not found.");
    }

    this.contacts.splice(index, 1);
    return "Contact deleted successfully.";
  }
}

let manager = new ContactManager();
const message = document.getElementById("message");
const contactList = document.getElementById("contact-list");

function showContacts() {
  contactList.innerHTML = "";

  manager.viewContacts().forEach((contact) => {
    const div = document.createElement("div");
    div.className = "contact-item";
    div.innerHTML = `
      <strong>${contact.name}</strong>
      <p>Id: ${contact.id}</p>
      <p>Email: ${contact.email}</p>
      <p>Phone: ${contact.phone}</p>
    `;
    contactList.appendChild(div);
  });
}

function showMessage(text) {
  message.textContent = text;
}

document.getElementById("add-form").addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    const contact = {
      id: Number(document.getElementById("add-id").value),
      name: document.getElementById("add-name").value.trim(),
      email: document.getElementById("add-email").value.trim(),
      phone: document.getElementById("add-phone").value.trim()
    };

    showMessage(manager.addContact(contact));
    showContacts();
    document.getElementById("add-form").reset();
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById("modify-form").addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    const id = Number(document.getElementById("modify-id").value);
    const updatedContact = {};
    const name = document.getElementById("modify-name").value.trim();
    const email = document.getElementById("modify-email").value.trim();
    const phone = document.getElementById("modify-phone").value.trim();

    if (name) {
      updatedContact.name = name;
    }

    if (email) {
      updatedContact.email = email;
    }

    if (phone) {
      updatedContact.phone = phone;
    }

    showMessage(manager.modifyContact(id, updatedContact));
    showContacts();
    document.getElementById("modify-form").reset();
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById("delete-form").addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    const id = Number(document.getElementById("delete-id").value);
    showMessage(manager.deleteContact(id));
    showContacts();
    document.getElementById("delete-form").reset();
  } catch (error) {
    showMessage(error.message);
  }
});

document.getElementById("view-btn").addEventListener("click", () => {
  showContacts();
});

document.getElementById("test-btn").addEventListener("click", () => {
  try {
    manager = new ContactManager();
    manager.addContact({ id: 1, name: "Lalith", email: "lalith@mail.com", phone: "9060123600" });
    manager.addContact({ id: 2, name: "Kumar", email: "kumar@mail.com", phone: "9060123600" });
    manager.modifyContact(1, { phone: "9060123600" });
    manager.deleteContact(2);
    showMessage("Simple test completed.");
    showContacts();
  } catch (error) {
    showMessage(error.message);
  }
});
