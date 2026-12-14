abstract class TakePhoto {
  constructor(
    public cameraMode: string,
    public filter: string,
  ) {}

  abstract getSepia(): void;
  getReelTime(): number {
    // some complex calculation
    return 8;
  }
}

class Instagram2 extends TakePhoto {
  constructor(
    public cameraMode: string,
    public filter: string,
    public burst: number,
  ) {
    super(cameraMode, filter);
  }

  getSepia(): void {
    console.log("Sepia");
  }
}

const pks = new Instagram2("test", "Test", 3);
console.log(pks.getReelTime());

//   Concept	                   Meaning

// abstract class   -->	Cannot create its direct object
// abstract method  -->	Method without implementation
// extends          -->	Inheritance
// super()          -->	Calls parent constructor
// override         -->	Explicitly indicates method overriding
// public           -->	Accessible from outside the class
// void             -->	Method doesn't return a value
