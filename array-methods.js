import { getUsers } from "./array-methods";
//ejercicio 3
const cities =[
  "Managua",
  "León",
  "Granada",
  "Masaya",
  "Matagalpa",
  "Nueva Guinea",
  "Chinandega",
  "Estelí",
  "Jinotega",
  "Bluefields",
  "Rivas",
  "Siuna",
];

  

  console.user = getUsers();
// Busca el primer usuario que vive en Managua
  const firstUserInManagua=user.find(user=>user.city==="Managua");
   //Resultado del ejercicio
   console.log({firstUserInManagua:firstUserInManagua});
  
   //ejercicio 20
   //use map para crear un un nuevo array de usuario con la propiedades en camenlcase
  const usersCamelCase = users.map(user => ({
    
  name: user.name,
  lastName: user.last_name,
  age: user.age,
  gender: user.gender,
  email: user.email,
  phone: user.phone,
  city: user.city
}))
//imprime el resultado en la consola
console.log(usersCamelCase);