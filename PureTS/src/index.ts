class User {
  email: string;
  name: string;
  city: string = "";

  constructor(email: string, name: string) {
    ((this.email = email), (this.name = name));
  }
}

const pk = new User("pk@gmail.com", "pk");
// pk.city = "ssm"