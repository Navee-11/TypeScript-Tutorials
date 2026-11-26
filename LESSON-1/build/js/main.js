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
let album;
let isActive;
let re = /\w+/g;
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
let myTuple = ["Dave", 42, true];
let mixed = ["Gray", 1, false];
myTuple = mixed; //Type '(string | number | boolean)[]' is not assignable to type '[string, number, boolean]'.
// interface User3 =stringOrNumber;
//Literal types
// let myName: "Dave";
// let userName: "Dave" | "John" | "Amy";//Just like consts
//Functions
const add = (a, b) => {
    return a + b;
};
//Sideeffects
const logMsg = (msessage) => {
    console.log(msessage);
};
logMsg("Hello");
logMsg(add(2, 3));
// logMsg(add("2", 3)); //Argument of type 'string' is not assignable to parameter of type 'number'.
let subtract = function (c, d) {
    return c - d;
};
//Basically interface does the same job as is used widely in clasess
/* interface MathFunction {
  (a: number, b: number): number;
} */
let multiply = function (c, d) {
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
const addAll = (a, b, c) => {
    if (typeof c !== "undefined")
        return a + b + c;
    return a + b;
};
logMsg(addAll(2, 3, 4));
//We can also use default value for parameters
const sumAll = (a, b, c = 2) => {
    return a + b + c;
};
logMsg(sumAll(2, 3));
logMsg(sumAll(2, 3, 5));
//If declare a and c as default parameter
const sumAll1 = (a = 5, b, c = 2) => {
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
const total = (a, ...nums) => {
    return a + nums.reduce((prev, curr) => prev + curr);
};
logMsg(total(10, 2, 3, 4, 5));
//Never-Example infinite loop
const createError = (errMsg) => {
    throw new Error(errMsg);
};
const infinite = () => {
    let i = 0;
    while (true) {
        i++;
        if (i > 100)
            break;
    }
};
//Where never type be useful
const numberOrString = (value) => {
    if (typeof value === "string")
        return "string";
    if (typeof value === "number")
        return "number";
    return createError("This should never happen");
};
//convert to more or less specific
let a = "hello";
let b = a; //Less specific
let c = a; //more specific
let d = "world";
let e = "world";
console.log(d, e);
const addOrConcat = (a, b, c) => {
    if (c === "add")
        return a + b;
    return "" + a + b;
};
// let myVal: string = addOrConcat(2, 2, "concat"); //Type 'string | number' is not assignable to type 'string'.Type 'number' is not assignable to type 'string'.
// let myVal: string = addOrConcat(2, 2, "concat") as string; //Type assertions I know I'm getting string
//Becareful TS sees no problem - but string is returned
// let myVal: number = addOrConcat(2, 2, "concat") as number;
// 10 as string;
//Conversion of type 'number' to type 'string' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.
let i = 10;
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
const year = document.getElementById("year");
let thisYear = new Date().getFullYear().toString();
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
    name;
    music;
    age;
    lang;
    secondLang; //If we are not initializing this variable
    constructor(name, music, age, lang = "Typescript") {
        this.name = name;
        this.music = music;
        this.age = age;
        this.lang = lang;
        this.name = name;
        this.music = music;
        this.age = age;
        this.lang = lang;
    }
    //Assignment in the body is not required- Because TypeScript automatically generates them when it sees access modifiers in constructor parameters.
    getAge() {
        return `Hello, I'm ${this.age}`;
    }
}
const class1 = new Coder("Naveen", "Jazz", 42);
console.log(class1.getAge());
// console.log(class1.age); //Property 'age' is private and only accessible within class 'Coder'.
// console.log(class1.language); //Property 'language' does not exist on type 'Coder'.
// class1.music = "Bass"; //Cannot assign to 'music' because it is a read-only property.
class WebDev extends Coder {
    computer;
    constructor(computer, name, music, age) {
        super(name, music, age);
        this.computer = computer;
        this.computer = computer;
    }
    getLang() {
        return `${this.name}, I write ${this.lang}`;
    }
}
const Sara = new WebDev("Windows", "Sara", "Lofi", 23);
//class implementing interface
class Guitarist {
    name;
    instrument;
    constructor(name, instrument) {
        this.name = name;
        this.instrument = instrument;
    }
    play(action) {
        return `${this.name} ${action} the ${this.instrument}`;
    }
}
const Page = new Guitarist("Jimmy", "guitar");
console.log(Page.play("strums"));
//Static memebers and method
class Peeps {
    name;
    static count = 0;
    static getCount() {
        return Peeps.count;
    }
    id;
    constructor(name) {
        this.name = name;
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
    dataState;
    constructor() {
        this.dataState = [];
    }
    get data() {
        return this.dataState;
    }
    set data(value) {
        if (Array.isArray(value) && value.every((el) => typeof el === "string")) {
            // return this.dataState = value;//Setters cannot return a value.ts(2408)
            this.dataState = value;
            return;
        }
        else
            throw new Error("param is not an array of string");
    }
}
const MyBands = new Bands();
MyBands.data = ["Neil Young", "Led Zep"]; //Setter is executed
// MyBands.data = [1, "Neil"];//Type 'number' is not assignable to type 'string'.
console.log(MyBands.data); //Getter is executed
MyBands.data = [...MyBands.data, "ZZ Top"];
console.log(MyBands.data);
const todaysTransactions = {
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
const student = {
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
    console.log(`${key}:${student[key]}`);
}
//We don't know the typeof student keys
Object.keys(student).map((key) => {
    console.log(student[key]);
});
const logStudentKey = (student, key) => {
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
const stringEcho = (arg) => arg;
//More generic works for all
const echo = (arg) => arg;
const isObj = (arg) => {
    return typeof arg === "object" && !Array.isArray(arg) && arg !== null;
};
console.log(isObj(true));
console.log(isObj("John"));
console.log(isObj([1, 2, 3, 4]));
console.log(isObj({ name: "John" }));
console.log(isObj(null));
const isTrue = (arg) => {
    if (Array.isArray(arg) && !arg.length) {
        return { value: arg, is: false };
    }
    if (isObj(arg) && !Object.keys(arg).length) {
        return { value: arg, is: false };
    }
    return { value: arg, is: !!arg };
};
console.log(isTrue([]));
console.log(isTrue("Hello"));
console.log(isTrue(true));
const processUser = (user) => {
    return user;
};
// console.log(processUser({ name: "Naveen" })); //Object literal may only specify known properties, and 'name' does not exist in type 'HasId'.
console.log(processUser({ name: "Naveen", id: 2 }));
//Complex example for Generics with extends
const getUsersProperty = (users, key) => {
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
class StateObject {
    data;
    constructor(value) {
        this.data = value;
    }
    get state() {
        return this.data;
    }
    set state(v) {
        this.data = v;
    }
}
//constructor StateObject<string>(value: string): StateObject<string>-THis is inferred by Typescript
const store = new StateObject("John");
console.log(store.state);
store.state = "Dave";
console.log(store.state);
//store.state = 42; //Type 'number' is not assignable to type 'string'.
const myState = new StateObject([15]);
myState.state = [12, "Dave", true];
console.log(myState.state);
const updateAssignment = (assign, propsToUpdate) => {
    return { ...assign, ...propsToUpdate };
};
const assign1 = {
    studentId: "compsci123",
    title: "Final Project",
    grade: 0,
};
console.log(updateAssignment(assign1, { grade: 95 }));
const assignGraded = updateAssignment(assign1, { grade: 95 });
console.log(assignGraded);
//required and readonly
const recordAssignment = (assign) => {
    //send to database etc
    return assign;
};
const assignVerified = {
    ...assignGraded,
    verified: true,
};
// console.log(recordAssignment({ assignGraded })); //Object literal may only specify known properties, and 'assignGraded' does not exist in type 'Required<Assignment>'.
console.log(recordAssignment({ ...assignGraded, verified: true }));
//Record
const hexColorMap = {
    red: "FF00000",
    green: "00FF00",
    blue: "0000FF",
};
const finalGrades = {
    Sara: "B",
    Kelly: "A",
};
const studentGrades = {
    Sara: {
        assign1: 85,
        assign2: 25,
    },
    Kelly: {
        assign1: 85,
        assign2: 65,
    },
};
const score = {
    studentId: "k123",
    grade: 75,
};
const preview = {
    studentId: "f123",
    title: "Final Project",
};
//ReturnType-Derive a type from functions
// type newAssign = { title: string; points: number };
const createNewAssign = (title, points) => {
    return { title, points };
};
const tsAssign = createNewAssign("Utility Types", 100);
console.log(tsAssign);
const assignArgs = ["Generics", 100];
const tsAssign2 = createNewAssign(...assignArgs);
console.log(tsAssign2);
const fetchUsers = async () => {
    const data = await fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .catch((err) => {
        if (err instanceof Error)
            console.log(err.message);
    });
    return data;
};
console.log(fetchUsers().then((data) => console.log(data)));
export {};
//# sourceMappingURL=main.js.map