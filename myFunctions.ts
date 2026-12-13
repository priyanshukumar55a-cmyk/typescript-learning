function addTwo(num: number):number {
  return num + 2;
//   return "Hello";
}

function toUpper(val: string) {
  return val.toUpperCase();
}

function signUpUser(name: string, email: string, isPaid: boolean) { }

let loginUser = (name: string, email: string, isPaid: boolean = false) => {};

addTwo(5);
toUpper("pk");

signUpUser("pk", "pk@gmail.com", true);
loginUser("pk", "pk@gmail.com");

const heros = ["thor", "spiderman", "ironman"]
heros.map((hero):string => {
    return `hero is ${hero}`
})
export {};
