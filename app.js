const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let people = [];

// Function to add 10 people
function addPerson(i) {
  if (i === 10) {
    showMenu();
    return;
  }

  console.log(`\nEntering person ${i + 1}`);

  rl.question("Enter ID: ", (id) => {
    rl.question("Enter First Name: ", (firstName) => {
      rl.question("Enter Last Name: ", (lastName) => {
        rl.question("Enter Age: ", (age) => {
          rl.question("Enter City: ", (city) => {

            people.push({
              id: id,
              firstName: firstName,
              lastName: lastName,
              age: age,
              city: city
            });

            console.log("Person Added ✅");

            addPerson(i + 1);
          });
        });
      });
    });
  });
}

// Menu Function
function showMenu() {
  console.log("\n========= MENU =========");
  console.log("1- View All People");
  console.log("2- View Specific Person");
  console.log("3- Delete All People");
  console.log("4- Delete Specific Person");
  console.log("5- View Full Name and City");

  rl.question("Choose option: ", (choice) => {

    if (choice == "1") {
      console.log(people);
      showMenu();
    }

    else if (choice == "2") {
      rl.question("Enter ID: ", (id) => {
        const person = people.find(p => p.id == id);
        console.log(person ? person : "Person Not Found ❌");
        showMenu();
      });
    }

    else if (choice == "3") {
      people = [];
      console.log("All People Deleted ❌");
      showMenu();
    }

    else if (choice == "4") {
      rl.question("Enter ID: ", (id) => {
        people = people.filter(p => p.id != id);
        console.log("Person Deleted ✅");
        showMenu();
      });
    }

    else if (choice == "5") {
      people.forEach(p => {
        console.log(`Full Name: ${p.firstName} ${p.lastName} - City: ${p.city}`);
      });
      showMenu();
    }

    else {
      console.log("Invalid Choice ❌");
      showMenu();
    }

  });
}


addPerson(0);