// const user2 : string[] = ['hc']
let tuser; // tuple {order matters}
tuser = ["hc", 131, true];
let rgb = [255, 123, 112];
const newUser = [12, "pk"];
newUser[1] = "hc"; //we can alter the tuple values with the same type
newUser.push(100); // TypeScript allows push() with values belonging to the tuple's union of element types (number | string)
console.log(newUser);
export {};
