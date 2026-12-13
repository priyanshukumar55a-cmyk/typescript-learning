// Interfaces are removed during compilation because they are only used for compile-time type checking

interface User {
  readonly dbId: number;
  email: string;
  userId: number;
  googleId?: string;
  // startTrail: () => string
  startTrail(): string; // same way but professional
  getCoupan(coupanname: string, value: number): number;
}

interface User {
  githubToken: string;
}

interface Admin extends User{
    role: string
}

const pk: User = {
  dbId: 22,
  email: "pk@gmail.com",
  userId: 2211,
  githubToken: "github",
  startTrail: () => {
    return "trial started";
  },
  getCoupan: (name: "prince", off: 50) => {
    return 10;
  },
};

export {};
