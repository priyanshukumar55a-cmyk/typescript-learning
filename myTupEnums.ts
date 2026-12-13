// const user2 : string[] = ['hc']

let tuser: [string, number, boolean]  // tuple {order matters}

tuser = ["hc", 131, true]

let rgb: [number, number, number] = [255, 123, 112]

type User2 = [number, string]
const newUser: User2 = [12, "pk"]

newUser[1] = "hc"  //we can alter the tuple values with the same type

newUser.push(100)  // TypeScript allows push() with values belonging to the tuple's union of element types (number | string)

//**Tuples provide fixed positional types, but ordinary TypeScript tuples are not inherently immutable

export { };