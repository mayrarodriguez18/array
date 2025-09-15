
//ejercicio 3
const getUsers = require("./users.js").getUsers;
const users = getUsers();
const cities =[
 
];

  

console.user = getUsers();
const firstUserInManagua = users.find(user => user.city === "Managua");


   console.log({firstUserInManagua:firstUserInManagua});
  //ejercicio 20
  const usersCamelCase = users.map(user => ({
  name: user.name,
  lastName: user.last_name,
  age: user.age,
  gender: user.gender,
  email: user.email,
  phone: user.phone,
  city: user.city
}))
console.log(usersCamelCase);