"use strict";
let score = 33;
let pk = {
    name: "pk",
    id: 334
};
pk = {
    username: "sk",
    id: 231
};
// function getDbId(id: number | string) {
//     // making some api calls
//     console.log(`DB id is: ${id}`)
// }
function getDbId(id) {
    if (typeof id === "string") {
        id.toLowerCase();
    }
}
getDbId(3);
getDbId('3');
//array
const date = [1, 2, 3];
const date2 = ["1", "2", "3", "4"];
const date3 = [1, 2, 3, "4", true];
let pi = 3.14;
let seatAllotment;
seatAllotment = "aisle";
// seatAllotment = "crew"  error
