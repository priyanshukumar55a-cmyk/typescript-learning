/* Enums are a TypeScript feature. The TypeScript compiler converts them into JavaScript objects and functions because JavaScript does not natively support TypeScript enums. */

const enum SeatChoice {
    AISLE = "aisle",
    MIDDLE = "middle",
    WINDOW = "window",  
    FOURTH = "fourth"
}

const hcSeat = SeatChoice.AISLE

export { };