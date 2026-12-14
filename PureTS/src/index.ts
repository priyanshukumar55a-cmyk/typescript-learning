// class User {
//   public email: string;
//   public name: string;
//   readonly city: string = "Ssm";

//   constructor(email: string, name: string) {
//     ((this.email = email), (this.name = name));
//   }
// }
class User {
  protected _coursecount = 1;
  readonly city: string = "Ssm";

  constructor(
    public email: string,
    public name: string,
    private userID: string,
  ) {}

  private deleteToken() {
    console.log("Token deleted");
  }

  get getAppleEmail(): string {
    return `apple${this.email}`;
  }

  get courseCount(): number {
    return this._coursecount;
  }

  set courseCount(courseNum) {
    // there should be no any return type like void / number / string
    if (courseNum <= 1) {
      throw new Error("Course count should be more than 1");
    }

    this._coursecount = courseNum;
  }
}

class SubUser extends User{
  isFamily: boolean = true
  changeCourseCount() {
    this._coursecount = 4;  //protected members are only accessible to that class and its child classes
  }
}

const pk = new User("pk@gmail.com", "pk", "1234");
// pk.city = "ssm"
