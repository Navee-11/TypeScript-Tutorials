// let myName = "Dave";
// myName = 2; //Type 'number' is not assignable to type 'String'.
// myName = "John";
// console.log(myName);
// let a: number = 12;
// let b: string = 6;
// let c: number = 2;
// console.log(a / b);
// console.log(b / c);

//'sum' is declared but its value is never read.Typescript can infer the type
/* const sum = (a: number, b: string) => {
  return a + b;
}; */
// console.log(sum(3, 4));
//Union
let album: string | number;
let isActive: number | boolean;
let re: RegExp = /\w+/g;

//Arrays
let stringArr = ["one", "Hey", "Naveen"];
let guitars = ["Strat", "Les Paul", 1230];
let mixedData = ["eVH", 1984, true];

//stringArr[0] = 42; //Type 'number' is not assignable to type 'string'.
// stringArr.push(42); //Argument of type 'number' is not assignable to parameter of type 'string'.
// console.log(stringArr);
// guitars.push(true); //Argument of type 'boolean' is not assignable to parameter of type 'string | number'.
// guitars.unshift("Jim");

/* let test = [];
let bands: string[] = [];
bands.push("Van Halen"); */

//Tuple
let myTuple: readonly [string, number, boolean] = ["Dave", 42, true];
let mixed = ["Gray", 1, false] as const;
myTuple = mixed; //Type '(string | number | boolean)[]' is not assignable to type '[string, number, boolean]'.
//   Target requires 3 element(s) but source may have fewer.
// myTuple[3] = 43;//Type '43' is not assignable to type 'undefined'.

//Objects
/* let myObj: Object = [];
console.log(typeof myObj);
myObj = {};

const exampleObj = {
  prop1: "Naveen",
  prop2: true,
}; */
// exampleObj.prop2 = 2;//Type 'number' is not assignable to type 'boolean'.

/* type Guitarist = {
  name: string;
  active: boolean;
  albums: (string | number)[];
};

let evh: Guitarist = {
  name: "Eddie",
  active: true,
  albums: [220, 221],
}; */
//Note:
//We cannot add new properties in obj

//Optional
/* type Guitarist1 = {
  name: string;
  active?: boolean;
  albums: (string | number)[];
};

let ebh: Guitarist1 = {
  name: "Naveen",
  albums: ["AK", 1],
};

const greet = (guitarist: Guitarist1) => {
  return `Hello ${guitarist.name} `;
};
console.log(greet(ebh)); */

//Interface
/* interface User {
  name?: string;
  active: boolean;
  albums: (string | number)[];
} */

/* let vbh: User = {
  name: "Naveen",
  active: true,
  albums: ["AK", 1],
}; */
/* const greet1 = (user: User) => {
  //   return `Hello ${user.name.toLowerCase()} `; //'user.name' is possibly 'undefined'. ANd we cannot use methods on optional props
  return `Hello ${user.name?.toLowerCase()} `;
}; */
/* Narrowing down the types 
const greet1 = (user: User) => {
  if (user.name) {
    return `Hello ${user.name.toLowerCase()}`;
  }
  return "Hello";
};
console.log(greet1(vbh)); */

//Enums
//"unlike most typescript features, enums are not a type-level addition to JavaScript—they are a runtime feature that comes with some overhead. If you don't need that overhead, it's best to use union types or literal types instead of enums."
//Enums start with 0 by default and increment by 1 for each member. We can also assign custom values to enum members.
/* const enum Grade {
  U,
  D,
  C,
  B,
  A,
}
console.log(Grade.A); */

//Type Aliases
type stringOrNumber = string | number;
/* type User = {
  name?: string;
  active: boolean;
  albums: stringOrNumber[]; //Type aliases
}; */

type UserId = stringOrNumber;

// interface User3 =stringOrNumber;

//Literal types
// let myName: "Dave";
// let userName: "Dave" | "John" | "Amy";//Just like consts

//Functions

const add = (a: number, b: number): number => {
  return a + b;
};
//Sideeffects
const logMsg = (msessage: any): void => {
  console.log(msessage);
};
logMsg("Hello");
logMsg(add(2, 3));
// logMsg(add("2", 3)); //Argument of type 'string' is not assignable to parameter of type 'number'.

let subtract = function (c: number, d: number): number {
  return c - d;
};

//Since both add and subtract have the same type signature
//Here we can use Type alias
//Type aliases is used mostly with functions
type MathFunction = (a: number, b: number) => number;

//Basically interface does the same job as is used widely in clasess
/* interface MathFunction {
  (a: number, b: number): number;
} */

let multiply: MathFunction = function (c, d) {
  return c * d;
};

logMsg(multiply(2, 2));

//Optional Parameters

/* const addAll = (a: number, b: number, c: number): number => {
  return a + b + c;
}; */
//Let's make c as optional
/* const addAll = (a: number, b: number, c?: number): number => {
  return a + b + c;
}; */
//This will throw an error.'c' is possibly 'undefined'.So we use typeguarding to tackle this
const addAll = (a: number, b: number, c?: number): number => {
  if (typeof c !== "undefined") return a + b + c;
  return a + b;
};
logMsg(addAll(2, 3, 4));

//We can also use default value for parameters
const sumAll = (a: number, b: number, c: number = 2): number => {
  return a + b + c;
};
logMsg(sumAll(2, 3));
logMsg(sumAll(2, 3, 5));
//If declare a and c as default parameter
const sumAll1 = (a: number = 5, b: number, c: number = 2): number => {
  return a + b + c;
};
logMsg(sumAll1(undefined, 2));

//logMsg(sumAll1(3)); //Expected 2-3 arguments, but got 1.
//This does not assign value to b assign it to a only.That is the reason default parameter are declared at the last
// We can skip this//

//Note: Type aliases and interfaces cannot be used for Default parameters function

//Rest Parameters

/* const total = (...nums: number[]): number => {
  return nums.reduce((prev, curr) => prev + curr);
};

logMsg(total(2, 3, 4, 5)); */
const total = (a: number, ...nums: number[]): number => {
  return a + nums.reduce((prev, curr) => prev + curr);
};
logMsg(total(10, 2, 3, 4, 5));

//Never-Example infinite loop

const createError = (errMsg: string): never => {
  throw new Error(errMsg);
};
const infinite = () => {
  let i: number = 0;
  while (true) {
    i++;
    if (i > 100) break;
  }
};

//Where never type be useful
const numberOrString = (value: string | number): string => {
  if (typeof value === "string") return "string";
  if (typeof value === "number") return "number";
  return createError("This should never happen");
};
// So logically, there’s no other possible type left. That last line is a safeguard.

// How never helps:
// TypeScript understands that createError() never returns
// So it doesn’t expect a valid string return after that line
// This keeps your function type-safe without forcing fake return values

//Custom Typeguard
/* const isNumber = (value: any): boolean => {
  return typeof value === "number" ? true : false;
};

//Use of Never guard
const numberOrString = (value: string | number): string => {
  if (typeof value === "string") return "string";
  if (isNumber(value)) return "number";
  return createError("This should never happen");
}; */

//Type Assertions

type One = string;
type Two = string | number;
type Three = "Hello";

//convert to more or less specific
let a: One = "hello";
let b = a as Two; //Less specific
let c = a as Three; //more specific

let d = <One>"world";
let e = <string | number>"world";
console.log(d, e);

const addOrConcat = (a: number, b: number, c: "add" | "concat") => {
  if (c === "add") return a + b;
  return "" + a + b;
};

// let myVal: string = addOrConcat(2, 2, "concat"); //Type 'string | number' is not assignable to type 'string'.Type 'number' is not assignable to type 'string'.
// let myVal: string = addOrConcat(2, 2, "concat") as string; //Type assertions I know I'm getting string

//Becareful TS sees no problem - but string is returned
// let myVal: number = addOrConcat(2, 2, "concat") as number;

// 10 as string;
//Conversion of type 'number' to type 'string' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.
let i = 10 as unknown as string;

//Where assertions are useful-DOM manipulation and HTML elements
const img = document.querySelector("img"); //const img: HTMLImageElement | null
const myImg = document.getElementById("#myID"); //const myImg: HTMLElement | null
// myImg.src//Property 'src' does not exist on type 'HTMLElement'.

/* const myImg = document.getElementById("img") as HTMLImageElement;
myImg.src; */

// const myimg = document.querySelector("#myID");//const img: Element | null
// const myimg = document.querySelector("#myId")!;
//const myimg: Element

//Copyright.js

//1st Variation
const year: HTMLElement | null = document.getElementById("year");
let thisYear: string = new Date().getFullYear().toString();
// year.setAttribute("date-time", thisYear); //'year' is possibly 'null'.
if (year) {
  year.setAttribute("date-time", thisYear);
  year.textContent = thisYear;
}

console.log(year);

//2nd Using Assertions
/* const year = document.getElementById("year") as HTMLSpanElement;
let thisYear: string = new Date().getFullYear().toString();
// year.setAttribute("date-time", thisYear); //'year' is possibly 'null'.
//If is not required here because we are definite telling ts that we have htmlspanelement 
year.setAttribute("date-time", thisYear);
year.textContent = thisYear;

console.log(year); */

//Classes

//Basic class definition
/* class Coder {
  name: string;
  music: string;
  age: number;
  constructor(name: string, music: string, age: number) {
    this.name = name;
    this.music = music;
    this.age = age;
  }
} */

//All the boiler plate can be reduced using access modifiers
class Coder {
  secondLang!: string; //If we are not initializing this variable
  constructor(
    public name: string,
    public readonly music: string,
    private age: number,
    protected lang: string = "Typescript", //Optional parameter
  ) {
    this.name = name;
    this.music = music;
    this.age = age;
    this.lang = lang;
  }
  //Assignment in the body is not required- Because TypeScript automatically generates them when it sees access modifiers in constructor parameters.
  public getAge() {
    return `Hello, I'm ${this.age}`;
  }
}
const class1 = new Coder("Naveen", "Jazz", 42);
console.log(class1.getAge());
// console.log(class1.age); //Property 'age' is private and only accessible within class 'Coder'.
// console.log(class1.language); //Property 'language' does not exist on type 'Coder'.
// class1.music = "Bass"; //Cannot assign to 'music' because it is a read-only property.

class WebDev extends Coder {
  constructor(
    public computer: string,
    name: string,
    music: string,
    age: number,
  ) {
    super(name, music, age);
    this.computer = computer;
  }
  public getLang() {
    return `${this.name}, I write ${this.lang}`;
  }
}

const Sara = new WebDev("Windows", "Sara", "Lofi", 23);
//console.log(Sara.getLang());
// console.log(Sara.age); //Property 'age' is private and only accessible within class 'Coder'.
//console.log(Sara.lang);//Property 'lang' is protected and only accessible within class 'Coder' and its subclasses.

//Interfaces
interface Musician {
  name: string;
  instrument: string;
  play(action: string): string;
}

//class implementing interface
class Guitarist implements Musician {
  name: string;
  instrument: string;
  constructor(name: string, instrument: string) {
    this.name = name;
    this.instrument = instrument;
  }
  play(action: string): string {
    return `${this.name} ${action} the ${this.instrument}`;
  }
}

const Page = new Guitarist("Jimmy", "guitar");
console.log(Page.play("strums"));

//Static memebers and method
class Peeps {
  static count: number = 0;
  static getCount(): number {
    return Peeps.count;
  }
  public id: number;
  constructor(public name: string) {
    this.name = name;
    this.id = ++Peeps.count;
  }
}

const Steve = new Peeps("Steve");
console.log(Peeps.count); //Static methods are directly accessed using class not any specific objects instantiated using class
console.log(Steve.id);
const John = new Peeps("John");
console.log(Peeps.count);
console.log(John.id);
const Amy = new Peeps("Amy");
console.log(Peeps.count);
console.log(Amy.id);

//Getter and setter-It is
class Bands {
  private dataState: string[];
  constructor() {
    this.dataState = [];
  }
  public get data(): string[] {
    return this.dataState;
  }
  public set data(value: string[]) {
    if (Array.isArray(value) && value.every((el) => typeof el === "string")) {
      // return this.dataState = value;//Setters cannot return a value.ts(2408)
      this.dataState = value;
      return;
    } else throw new Error("param is not an array of string");
  }
}
const MyBands = new Bands();
MyBands.data = ["Neil Young", "Led Zep"]; //Setter is executed
// MyBands.data = [1, "Neil"];//Type 'number' is not assignable to type 'string'.
console.log(MyBands.data); //Getter is executed
MyBands.data = [...MyBands.data, "ZZ Top"];
console.log(MyBands.data);

//Index signatures-These are useful when creating an object but you do not know the name of the keys but you know the structure

// interface TransactionObj {
//   Pizza: number;
//   Books: number;
//   Job: number;
// }

// const todaysTransactions: TransactionObj = {
//   Pizza: -10,
//   Books: -5,
//   Job: 50,
// };
//There could be a  time where we will not know the names of the property while creating interfaces in advance
//That is where index signature comes to help

//console.log(todaysTransactions.Pizza);
//console.log(todaysTransactions["Pizza"]);

//let prop: string = "Pizza";
//console.log(todaysTransactions[prop]); //Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'TransactionObj'.
//   No index signature with a parameter of type 'string' was found on type 'TransactionObj'.
//Same issue
/* const todaysNet=(transactions:TransactionObj):number{
    let total=0;
    for (const transaction in transactions) {
       total+=transactions[transaction];
        
    }
    return total;
} */

//Same issue

/* const todaysNet = (transactions: TransactionObj): number => {
  let total = 0;
  for (const transaction in transactions) {
    total += transactions[transaction];
  }
  return total;
}; */ //Object is possibly 'undefined'.
//The subtle problem

/* In strict TypeScript settings, transaction is inferred as string, but TypeScript can’t guarantee that:
transactions[transaction]

actually exists—even though your index signature says it should return a number.

So sometimes TypeScript may complain like:

Element implicitly has an 'any' type
or
Type 'number | undefined' is not assignable to type 'number'

This happens especially if:

noUncheckedIndexedAccess is enabled

TypeScript is cautious—at runtime, someone could access a key that doesn’t exist.
 */
//Index signature

interface TransactionObj {
  //   [index: Boolean]: number; //An index signature parameter type must be 'string', 'number', 'symbol', or a template literal type.
  [index: string]: number; //Keys-string,value-numbers
}

const todaysTransactions: TransactionObj = {
  Pizza: -10,
  Books: -5,
  Job: 50,
};

//This can also be used to add properties to this
/* interface TransactionObj {
  [index: string]: number; //Keys-string,value-numbers
  Pizza: number;
  Books: number;
  Job: number;
}

const todaysTransactions: TransactionObj = {
  Pizza: -10,
  Books: -5,
  Job: 50,
  Dave: 42,
}; */
/* const todaysNet = (transactions: TransactionObj): number => {
  let total = 0;
  for (const transaction in transactions) {
    const value = transactions[transaction];
    if (value !== undefined) {
      total += value;
    }
  }
  return total;
}; */

// console.log(todaysNet(todaysTransactions));

console.log(todaysTransactions["Dave"]); //Undefined -But typescript does not throw error
////////////////////////////////////////

interface Student {
  //   [key: string]: string | number | number[] | undefined;
  name: string;
  GPA: number;
  classes?: number[];
}

const student: Student = {
  name: "Naveen",
  GPA: 3.5,
  classes: [100, 200],
};
// console.log(student.test);

/* for (const key in student) {
  console.log(`${key}:${student[key]}`);
} */
//Iterate without the index signature

for (const key in student) {
  console.log(`${key}:${student[key as keyof Student]}`);
}
//We don't know the typeof student keys
Object.keys(student).map((key) => {
  console.log(student[key as keyof typeof student]);
});

const logStudentKey = (student: Student, key: keyof Student): void => {
  console.log(`Student ${key}: ${student[key]}`);
};

logStudentKey(student, "name");

//////////////////////////////////////
//Utility Types-We can provide literal as we cannot do it in the index signature
/* interface Incomes {
  [key: string]: number;
} */

/* type Streams = "salary" | "bonus" | "sideHustle";

type Incomes = Record<Streams, number>;
const monthlyIncome: Incomes = {
  salary: 500,
  bonus: 100,
  sideHustle: 500,
};
for (const revenue in monthlyIncome) {
  console.log(monthlyIncome[revenue as keyof Incomes]);
} */

//Generics-Allows us to have a placeholder

//String specific
const stringEcho = (arg: string): string => arg;
//More generic works for all
const echo = <T>(arg: T): T => arg;

const isObj = <T>(arg: T): boolean => {
  return typeof arg === "object" && !Array.isArray(arg) && arg !== null;
};
console.log(isObj(true));
console.log(isObj("John"));
console.log(isObj([1, 2, 3, 4]));
console.log(isObj({ name: "John" }));
console.log(isObj(null));

/* const isTrue = <T>(arg: T): { arg: T; is: boolean } => {
  if (Array.isArray(arg) && !arg.length) {
    return { arg, is: false };
  }
  if (isObj(arg) && !Object.keys(arg as keyof T).length) {
    return { arg, is: false };
  }
  return { arg, is: !!arg };
}; */

interface Boolcheck<T> {
  value: T;
  is: boolean;
}
const isTrue = <T>(arg: T): Boolcheck<T> => {
  if (Array.isArray(arg) && !arg.length) {
    return { value: arg, is: false };
  }
  if (isObj(arg) && !Object.keys(arg as keyof T).length) {
    return { value: arg, is: false };
  }
  return { value: arg, is: !!arg };
};

console.log(isTrue([]));
console.log(isTrue("Hello"));
console.log(isTrue(true));

interface HasId {
  id: number;
}

const processUser = <T extends HasId>(user: T): T => {
  return user;
};

// console.log(processUser({ name: "Naveen" })); //Object literal may only specify known properties, and 'name' does not exist in type 'HasId'.
console.log(processUser({ name: "Naveen", id: 2 }));

//Complex example for Generics with extends

const getUsersProperty = <T extends HasId, K extends keyof T>(
  users: T[],
  key: K,
): T[K][] => {
  return users.map((user) => user[key]);
};
const userArray = [
  {
    id: 1,
    name: "Naveen",
    email: "naveen@example.com",
    isActive: true,
  },
  {
    id: 2,
    name: "Aisha",
    email: "aisha@example.com",
    isActive: false,
  },
  {
    id: 3,
    name: "Rahul",
    email: "rahul@example.com",
    isActive: true,
  },
];

console.log(getUsersProperty(userArray, "name"));
console.log(getUsersProperty(userArray, "email"));

// Generics in a Classes

class StateObject<T> {
  private data: T;
  constructor(value: T) {
    this.data = value;
  }

  public get state(): T {
    return this.data;
  }

  public set state(v: T) {
    this.data = v;
  }
}
//constructor StateObject<string>(value: string): StateObject<string>-THis is inferred by Typescript
const store = new StateObject("John");
console.log(store.state);
store.state = "Dave";
console.log(store.state);
//store.state = 42; //Type 'number' is not assignable to type 'string'.

const myState = new StateObject<(string | number | boolean)[]>([15]);
myState.state = [12, "Dave", true];
console.log(myState.state);

//Utility Types-this is useful for common type transformation

//Partial

interface Assignment {
  studentId: string;
  title: string;
  grade: number;
  verified?: boolean;
}

const updateAssignment = (
  assign: Assignment,
  propsToUpdate: Partial<Assignment>,
): Assignment => {
  return { ...assign, ...propsToUpdate };
};
const assign1: Assignment = {
  studentId: "compsci123",
  title: "Final Project",
  grade: 0,
};

console.log(updateAssignment(assign1, { grade: 95 }));

const assignGraded: Assignment = updateAssignment(assign1, { grade: 95 });
console.log(assignGraded);

//required and readonly

const recordAssignment = (assign: Required<Assignment>): Assignment => {
  //send to database etc
  return assign;
};

const assignVerified: Readonly<Assignment> = {
  ...assignGraded,
  verified: true,
};

// console.log(recordAssignment({ assignGraded })); //Object literal may only specify known properties, and 'assignGraded' does not exist in type 'Required<Assignment>'.
console.log(recordAssignment({ ...assignGraded, verified: true }));

//Record
const hexColorMap: Record<string, string> = {
  red: "FF00000",
  green: "00FF00",
  blue: "0000FF",
};

type Students1 = "Sara" | "Kelly";
type LetterGrades = "A" | "B" | "C" | "D" | "U";

const finalGrades: Record<Students1, LetterGrades> = {
  Sara: "B",
  Kelly: "A",
};

interface Grades {
  assign1: number;
  assign2: number;
}

const studentGrades: Record<Students1, Grades> = {
  Sara: {
    assign1: 85,
    assign2: 25,
  },
  Kelly: {
    assign1: 85,
    assign2: 65,
  },
};

//Pick and Omit

type AssignResult = Pick<Assignment, "studentId" | "grade">;

const score: AssignResult = {
  studentId: "k123",
  grade: 75,
};

type AssignPreview = Omit<Assignment, "grade" | "verified">;

const preview: AssignPreview = {
  studentId: "f123",
  title: "Final Project",
};

//Exclude and Interfaces-Not used in interface

type adjustGrade = Exclude<LetterGrades, "U">;

type highGardes = Extract<LetterGrades, "A" | "B">;

//Non nullable
type AllPossibleGrades = "Dave" | "John" | null | undefined;

type NamesOnly = NonNullable<AllPossibleGrades>;

//ReturnType-Derive a type from functions

// type newAssign = { title: string; points: number };

const createNewAssign = (title: string, points: number) => {
  return { title, points };
};

type newAssign = ReturnType<typeof createNewAssign>;

const tsAssign: newAssign = createNewAssign("Utility Types", 100);

console.log(tsAssign);

//Parameters

type AssignParams = Parameters<typeof createNewAssign>;

const assignArgs: AssignParams = ["Generics", 100];

const tsAssign2: newAssign = createNewAssign(...assignArgs);
console.log(tsAssign2);

//Awaited-Helps us with the return type of a promise

interface User1 {
  id: number;
  name: string;
  username: string;
  email: string;
}
const fetchUsers = async (): Promise<User1[]> => {
  const data = await fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .catch((err) => {
      if (err instanceof Error) console.log(err.message);
    });
  return data;
};

type FetchUsersReturnType = Awaited<ReturnType<typeof fetchUsers>>;
console.log(fetchUsers().then((data) => console.log(data)));
