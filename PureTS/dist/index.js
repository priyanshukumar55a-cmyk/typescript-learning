"use strict";
class User {
    email;
    name;
    city = "";
    constructor(email, name) {
        ((this.email = email), (this.name = name));
    }
}
const pk = new User("pk@gmail.com", "pk");
// pk.city = "ssm"
//# sourceMappingURL=index.js.map