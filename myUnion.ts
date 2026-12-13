let score: number | string = 33;

type USER = {
    name: string
    id: number
}

type ADMIN = {
    username: string;
    id: number
}

let pk: USER | ADMIN = {
    name: "pk",
    id: 334
}

pk = {
    username: "sk",
    id: 231
}

// function getDbId(id: number | string) {
//     // making some api calls
//     console.log(`DB id is: ${id}`)
// }

function getDbId(id: number | string) {
    if (typeof id === "string") {
      id.toLowerCase()
  }
}

getDbId(3)
getDbId('3')

//array
const date : number[] = [1,2,3] 
const date2 : string[] = ["1","2","3","4"] 
const date3: (string | number | boolean)[] = [1, 2, 3, "4", true] 

let pi: 3.14 = 3.14

let seatAllotment: "aisle" | "middle" | "window"

seatAllotment = "aisle"
// seatAllotment = "crew"  error

export { };