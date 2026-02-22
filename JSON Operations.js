let user = {
    name: "Santhosh",
    age: 22
};

// object → JSON
let jsonString = JSON.stringify(user);
console.log(jsonString);

// JSON → object
let obj = JSON.parse(jsonString);
console.log(obj.name);