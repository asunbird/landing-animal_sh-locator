// Initialize an empty array to store contacts
let contacts = [];

const newContact = {
            frontend: 'Svitlana Chepurna',
            backend: 'Oleksandr Ivanov',
            linkedIn: "Profile-link[0]",
            email: "email[0]"
        };
// Add the new contact to the contacts array
contacts.push(newContact);

function Home () {
    // Display the retrieved contacts on the page
    console.log(contacts);
}

Home();