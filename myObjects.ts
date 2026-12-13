const User = {
  name: "Priyanshu",
  email: "pk@gmail.com",
  iaActive: true,
};

function createUser({
  name,
  isPaid,
}: {
  name: string;
  isPaid: boolean;
}): object {
  return {};
}

let newUser = { name: "pk", isPaid: false, email: "pk@gmail.com" };

createUser(newUser);

function createCourse(): { name: string; price: number } {
  return {name:"reactjs", price:399};
}

type User = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  credcardDetails ? : number
};

type cardNumber = {
  cardnumber : string
}
type cardDate = {
  cardDate : string
}

type cardDetails = cardNumber & cardDate & {
  cvv : number
}

let myUser: User = {
  _id: "12345",
  name: "Pk",
  email: "pk@gmail.com",
  isActive : false
}

myUser.email = "p@gmail.com"

// function createUser2(user: User): User{
//   return { name: "", email: "", isActive: true };
// }

// createUser2({ name: "", email: "", isActive: true });

export {};
