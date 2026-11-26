# TypeScript Basics Quiz and Practice Tasks

This quiz is based on the concepts covered in [LESSON-1/src/main.ts](src/main.ts).

## Quiz

### 1) Type inference and assignment

What will TypeScript complain about in this code?

```ts
let myName = "Dave";
myName = 2;
```

A. Nothing, JavaScript allows it
B. Type 'number' is not assignable to type 'string'
C. It will convert number to string automatically
D. It will throw a runtime error

### 2) Union types

Which of these is a valid declaration?

A. `let album: string & number;`
B. `let album: string | number;`
C. `let album: [string, number];`
D. `let album: { name: string };`

### 3) Arrays

Which statement is true?

```ts
let guitars = ["Strat", "Les Paul", 1230];
```

A. The array is typed as `string[]`
B. The array is typed as `(string | number)[]`
C. The array is typed as `readonly []`
D. TypeScript will reject it

### 4) Tuple

What does this declaration mean?

```ts
let myTuple: readonly [string, number, boolean] = ["Dave", 42, true];
```

A. A tuple with exactly 3 values in that order
B. An array of any length with those types
C. An object with properties `string`, `number`, `boolean`
D. A function returning 3 values

### 5) Optional properties

In an object type like this:

```ts
type Guitarist = {
  name: string;
  active?: boolean;
  albums: (string | number)[];
};
```

What is the effect of `active?: boolean`?

A. It must always exist
B. It is optional and may be omitted
C. It must be a boolean array
D. It means `active` is a function

### 6) Interface narrowing

Why does this pattern work?

```ts
if (user.name) {
  return `Hello ${user.name.toLowerCase()}`;
}
```

A. It changes the value of `user.name`
B. It narrows the type inside that block
C. It makes `name` required
D. It converts `name` to lowercase automatically

### 7) Function parameters

What is the key difference between these?

```ts
const addAll = (a: number, b: number, c?: number): number => {
  if (typeof c !== "undefined") return a + b + c;
  return a + b;
};
```

A. `c` is always required
B. `c` is optional, so TypeScript needs a guard before using it
C. The function returns `void`
D. It cannot compile

### 8) Default parameters

Which expression is valid?

```ts
const sumAll = (a: number, b: number, c: number = 2): number => {
  return a + b + c;
};
```

A. `sumAll(2, 3)`
B. `sumAll(2, 3, 5)`
C. Both A and B
D. Neither A nor B

### 9) Rest parameters

What does this function do?

```ts
const total = (a: number, ...nums: number[]): number => {
  return a + nums.reduce((prev, curr) => prev + curr);
};
```

A. Adds all values into one number
B. Returns the first number only
C. Creates an array from numbers
D. Throws an error

### 10) `never`

Why is `never` useful here?

```ts
const createError = (errMsg: string): never => {
  throw new Error(errMsg);
};
```

A. It means the function always returns a value
B. It means the function never returns normally
C. It means the function returns `null`
D. It means the function is asynchronous

### 11) Type assertions

Which is the safest way to tell TypeScript you know a value is an `HTMLImageElement`?

A. `document.getElementById("img") as HTMLImageElement`
B. `document.getElementById("img")`
C. `document.getElementById("img") as number`
D. `document.getElementById("img")! as any`

### 12) Classes

What is the difference between `private` and `protected`?

A. Both are exactly the same
B. `private` is only accessible inside the class; `protected` is accessible inside the class and subclasses
C. `protected` is only accessible outside the class
D. `private` only works with functions

### 13) Interface vs class

What does this guarantee?

```ts
class Guitarist implements Musician {
  // ...
}
```

A. The class can only have one method
B. The class must include the members required by `Musician`
C. The class cannot be instantiated
D. The class becomes abstract

### 14) Type aliases

Which is a correct use of a type alias?

A. `type UserId = string | number;`
B. `type UserId = if (x) => x;`
C. `type UserId = class {}`
D. `type UserId = 42;`

## Short-answer challenge

Try answering these without looking at the notes:

1. Explain the difference between arrays and tuples.
2. Why do we use `readonly` in a tuple?
3. What is the purpose of `as const`?
4. What happens if you try to use `user.name.toLowerCase()` when `name` is optional?
5. Why is `never` better than returning a fake value?

## Practice Tasks

### Task 1: Build a typed musician object

Create a type or interface for a musician with:

- `name: string`
- `instrument: string`
- `active?: boolean`
- `albums: (string | number)[]`

Then create one valid object and one invalid object.

### Task 2: Write a union-based function

Create a function that accepts `string | number` and returns:

- `"string"` if the value is a string
- `"number"` if the value is a number
- else throw an error using `never`

### Task 3: Practice optional/default/rest parameters

Write a function:

```ts
const calc = (a: number, b: number, c?: number): number => { ... }
```

Then rewrite it using:

- a default value for `c`
- rest parameters to handle multiple numbers

### Task 4: DOM type assertion practice

In a TS file, write code to:

- select an element by `id`
- assert it as `HTMLSpanElement`
- set `.textContent` to the current year

Then write the same logic without `as` and using a null check.

### Task 5: Class inheritance challenge

Create a class `Coder` with:

- `name`
- `music`
- `age` as private
- `lang` as protected

Then create a subclass `WebDev` that accesses `lang` and prints a message. Also try to access `age` from the subclass and note the error.

### Task 6: Interface implementation

Write an interface:

```ts
interface Musician {
  name: string;
  instrument: string;
  play(action: string): string;
}
```

Then create a class `Guitarist` that implements it and logs a play message.

## Quick self-check

Before you move on, make sure you can explain these confidently:

- union types
- arrays vs tuples
- optional properties
- type aliases vs interfaces
- default and rest parameters
- `never`
- type assertions
- private vs protected
- class inheritance

## Additional MCQ Set

### 15) Type inference

```ts
let total = 10;
total = "20";
```

What happens?

A. TypeScript changes the type to string automatically
B. TypeScript throws an error because `total` was inferred as `number`
C. It creates a union automatically
D. Nothing happens at runtime

### 16) Union type

```ts
let status: "online" | "offline" | 0;
```

Which value is valid?

A. "busy"
B. "online"
C. true
D. undefined

### 17) Arrays and type safety

```ts
let tags: string[] = ["ts", "js"];
tags.push(2);
```

A. The code works because arrays are dynamic
B. TypeScript rejects the push because `2` is not a string
C. TypeScript casts `2` to string
D. The array becomes `(string | number)[]`

### 18) Tuple literal mismatch

```ts
let user: [string, number] = ["Ava", 21, true];
```

What is the issue?

A. The tuple is missing values
B. The tuple has too many values
C. `true` is not assignable to `number`
D. Both B and C

### 19) Object optional property

```ts
type Product = {
  id: number;
  name: string;
  discount?: number;
};
```

Which object is valid?

A. `{ id: 1, name: "Book" }`
B. `{ id: 1, name: "Book", discount: "10" }`
C. `{ id: 1 }`
D. `{ name: "Book", discount: 5 }`

### 20) Interface with optional property

```ts
interface User {
  email?: string;
  active: boolean;
}
```

Which is valid?

A. `{ active: true }`
B. `{ email: "a@b.com" }`
C. `{ email: 4, active: false }`
D. `{}`

### 21) Function return type

```ts
const multiply = (x: number, y: number): number => x * y;
```

What does the return type do?

A. It lets the function return anything
B. It guarantees the function returns a number
C. It changes the parameter types
D. It makes the function slower

### 22) Default parameter

```ts
const getTotal = (a: number, b: number = 5) => a + b;
```

What is the result of `getTotal(3)`?

A. 8
B. 3
C. 5
D. Error

### 23) Rest parameter

```ts
const sum = (...nums: number[]) => nums.reduce((p, c) => p + c, 0);
```

What does this do?

A. Adds all numbers in the list
B. Returns the first number only
C. Accepts only one number
D. Converts numbers to strings

### 24) Type assertion

```ts
const value = someInput as unknown as string;
```

Why is this sometimes used?

A. To avoid runtime errors
B. To intentionally override TypeScript’s type checking
C. To create a new variable
D. To define a function

### 25) `never` with unreachable branch

```ts
const checkType = (value: string | number): string => {
  if (typeof value === "string") return "string";
  if (typeof value === "number") return "number";
  return createError("No match");
};
```

Why is `createError` useful here?

A. It gives a fallback string
B. It ensures the function can never fall through incorrectly
C. It converts the value to boolean
D. It makes the return type `number`

### 26) Class access modifiers

```ts
class Person {
  private age: number;
  protected name: string;
}
```

Which statement is true?

A. `age` is accessible from subclasses
B. `name` is accessible only inside the class
C. `age` is accessible only inside the class
D. both are accessible outside the class

### 27) Interface implementation

```ts
interface Animal {
  sound: string;
  makeSound(): string;
}
```

Which class correctly implements it?

A. `class Dog { sound = "woof"; }`
B. `class Dog { sound = "woof"; makeSound() { return this.sound; } }`
C. `class Dog { makeSound(): number { return 1; } }`
D. `class Dog { name: string; }`

### 28) Type alias

```ts
type ID = string | number;
let userId: ID = "abc123";
```

Which statement is true?

A. `userId` can only be a string
B. `userId` can be either string or number
C. `userId` must be a boolean
D. TypeScript will reject it

## One Practice Question Per Concept

### 1. Variables and type inference

Write a TypeScript example where a variable is inferred as a number, then show one invalid assignment and explain the reason.

### 2. Union types

Declare a variable that can hold either a `string` or a `number`, then assign two valid values and one invalid value.

### 3. Arrays and tuples

Create:

- an array of strings
- an array with mixed `string | number`
- a tuple with fixed positions

Then explain why the tuple is different from an array.

### 4. Objects and optional properties

Create an interface or type for a user with `name`, `email?`, and `active`. Then create:

- one valid object
- one object missing an optional field
- one invalid object

### 5. Interfaces and narrowing

Create an interface `Person` with an optional `name` property. Then write a function that safely returns a greeting using an `if` check before calling `.toLowerCase()`.

### 6. Enums and literal types

Write an enum for grades (`U`, `D`, `C`, `B`, `A`) and also show a literal type example like `let grade: "A" | "B" | "C";`.

### 7. Functions and return types

Write a function `add(a: number, b: number): number` and a second function that accepts an optional third parameter and returns the sum safely.

### 8. Default and rest parameters

Write a function that takes `a: number` and then uses rest parameters to add all remaining numbers. Also show a version with a default value for the last argument.

### 9. `never` and type guards

Create a function that accepts `string | number` and returns a string. Use a `typeof` check and a `never` branch for impossible cases.

### 10. Type assertions and DOM

Write code that selects an element by `id`, asserts it as `HTMLSpanElement`, and updates its `textContent` to the current year. Then write the same logic using a null check instead of assertion.

### 11. Classes and access modifiers

Create a class with `public`, `private`, and `protected` members. Then show which ones are accessible inside the class and in a subclass.

### 12. Interfaces and class implementation

Create an interface `Musician` with `name`, `instrument`, and `play(action: string): string`. Then create a class `Guitarist` implementing it.

## Answer key for the extra MCQ set

15. B
16. B
17. B
18. D
19. A
20. A
21. B
22. A
23. A
24. B
25. B
26. C
27. B
28. B

## Missing Concepts Coverage

These questions cover the points that were skipped earlier from the lesson file.

### 29) `readonly` tuple

```ts
let myTuple: readonly [string, number, boolean] = ["Dave", 42, true];
myTuple[0] = "John";
```

What happens?

A. It changes the value successfully
B. TypeScript throws an error because the tuple is readonly
C. It makes the tuple optional
D. It converts the tuple to an object

### 30) `as const`

```ts
const mixed = ["Gray", 1, false] as const;
```

What is the type of `mixed`?

A. `string[]`
B. `(string | number | boolean)[]`
C. `readonly ["Gray", 1, false]`
D. `number[]`

### 31) Literal types

```ts
let userName: "Dave" | "John" | "Amy";
userName = "Sam";
```

What is the result?

A. Compiles with no issue
B. TypeScript rejects "Sam"
C. It becomes a number
D. It becomes `string[]`

### 32) Enums

```ts
const enum Grade {
  U,
  D,
  C,
  B,
  A,
}
```

What is `Grade.A`?

A. 0
B. 1
C. 4
D. "A"

### 33) Function type alias

```ts
type MathFunction = (a: number, b: number) => number;
```

What is this used for?

A. Declaring a variable that is a function with that signature
B. Creating a class
C. Defining a tuple
D. Declaring an enum

### 34) `void` return

```ts
const logMsg = (msg: any): void => {
  console.log(msg);
};
```

Which statement is true?

A. `logMsg` returns a number
B. `logMsg` is used for side effects and does not return a meaningful value
C. `logMsg` must return `null`
D. `logMsg` cannot accept `any`

### 35) Custom type guard

```ts
const isNumber = (value: any): boolean => typeof value === "number";
```

Why is this useful?

A. It turns numbers into strings
B. It helps narrow `string | number` to `number`
C. It defines an enum
D. It makes `value` readonly

### 36) `Object` and property restrictions

```ts
let myObj: Object = [];
myObj = {};
```

What does this show?

A. Arrays and objects are the same type
B. `Object` can hold many kinds of values, but not all property access is safe
C. `Object` is a tuple type
D. `Object` is only for strings

### 37) Optional chaining

```ts
const greet = (user: { name?: string }) => {
  return `Hello ${user.name?.toLowerCase()}`;
};
```

What does `?.` do?

A. It converts the value to uppercase
B. It only calls `toLowerCase()` if `name` exists
C. It creates a new property
D. It makes the object mutable

### 38) Type assertions with `unknown`

```ts
let i = 10 as unknown as string;
```

Why is this pattern sometimes used?

A. Because `unknown` is automatically a string
B. It bypasses TypeScript checks intentionally, so it must be used carefully
C. It makes `i` readonly
D. It prevents runtime errors

## Extra Practice Questions for Missed Concepts

### Practice 13: `readonly` and `as const`

Write a tuple and a constant array using `readonly` and `as const`. Then explain why one is fixed and the other is deeply readonly.

### Practice 14: Literal types and enum values

Create a variable using literal types, then create an enum for student grades and print one enum value.

### Practice 15: Function type alias

Define a type alias for a function `(a: number, b: number) => number` and assign it to a variable. Then call it with two numbers.

### Practice 16: `void`, side effects, and custom type guard

Write a `void` function that logs a message, then write a type guard that checks whether a value is a number and use it in a union function.

### Practice 17: Optional chaining and `Object` type

Create an object with an optional property and print a greeting using optional chaining. Then declare a variable of type `Object` and assign it to an empty object or array.

### Practice 18: Type assertions and DOM

Write two versions of code that update the text of an element:

- one with a null-check
- one with an assertion

Then explain when both are valid and when assertions are riskier.

## Final concept checklist

By the end of this lesson, you should understand all of these:

- type inference
- union types
- arrays vs tuples
- `readonly` and `as const`
- object types and optional properties
- interfaces and optional chaining
- enums and literal types
- type aliases
- functions and return types
- optional/default/rest parameters
- `void`, `never`, and custom type guards
- type assertions and DOM handling
- classes, inheritance, and access modifiers
- generics
- `typeof` / `keyof`
- utility types like `Partial`, `Pick`, `Omit`
- derived types like `ReturnType` and `Parameters`

## Advanced Basics Still Missing

### 39) Generic function

```ts
const identity = <T>(value: T): T => value;
const x = identity("hello");
```

What is the type of `x`?

A. `string`
B. `any`
C. `unknown`
D. `never`

### 40) Generic constraint

```ts
function printLength<T extends { length: number }>(item: T) {
  console.log(item.length);
}
```

Why is this useful?

A. It prevents any input
B. It restricts `T` to values with a `length` property
C. It makes the function return `void`
D. It creates an enum

### 41) `typeof` operator

```ts
const arr = ["a", "b"];
type Arr = typeof arr;
```

What is `Arr`?

A. `string`
B. `string[]`
C. `readonly string[]`
D. `number[]`

### 42) `keyof`

```ts
type Person = {
  name: string;
  age: number;
};

type Keys = keyof Person;
```

What is `Keys`?

A. `string | number`
B. `"name" | "age"`
C. `Person[]`
D. `unknown`

### 43) Utility type: `Partial`

```ts
type User = {
  id: number;
  name: string;
};

type PartialUser = Partial<User>;
```

What does `Partial<User>` do?

A. Makes all properties optional
B. Makes all properties required
C. Removes all properties
D. Converts the type to a tuple

### 44) Utility type: `Pick`

```ts
type User = {
  id: number;
  name: string;
  active: boolean;
};

type UserName = Pick<User, "name">;
```

Which is valid for `UserName`?

A. `{ name: string }`
B. `{ id: number, name: string }`
C. `{ name: string, active: boolean }`
D. `string`

### 45) `ReturnType`

```ts
function makeGreeting() {
  return "Hello";
}

type Result = ReturnType<typeof makeGreeting>;
```

What is `Result`?

A. `string`
B. `number`
C. `void`
D. `unknown`

### 46) `Parameters`

```ts
function add(a: number, b: number): number {
  return a + b;
}

type AddParams = Parameters<typeof add>;
```

What is `AddParams`?

A. `[number, number]`
B. `number[]`
C. `string`
D. `void`

### 47) `Omit`

```ts
type User = {
  id: number;
  name: string;
  email: string;
};

type PublicUser = Omit<User, "email">;
```

What does `PublicUser` include?

A. `{ id: number; name: string }`
B. `{ email: string }`
C. `{ id: number; email: string }`
D. `string`

## Extra Practice Questions for Remaining Concepts

### Practice 19: Generics

Write a generic function that returns the same type it receives. Then call it with a string and a number.

### Practice 20: Generic constraints

Create a generic function that accepts an object with a `length` property and logs it. Then call it with a string and an array.

### Practice 21: `typeof`, `keyof`, and mapped types

Create an object type and then:

- use `typeof` to derive the type of a variable
- use `keyof` to derive the allowed keys
- use `Partial` to make all fields optional

### Practice 22: Utility types

Create a type `User` with `id`, `name`, `email`, and `active`. Then:

- create `Pick<User, "name" | "email">`
- create `Omit<User, "email">`
- create `Partial<User>`

### Practice 23: Derived function types

Write a function `getUser()` returning `{ id: number; name: string }`. Then create a type using `ReturnType<typeof getUser>` and a type using `Parameters<typeof getUser>` for a different function.

### Practice 24: `typeof` in practice

Write a constant array, then create another variable whose type is inferred from the array using `typeof`. Explain the benefit of doing this.

## Final advanced answer key

39. A
40. B
41. C
42. B
43. A
44. A
45. A
46. A
47. A

---

# Beginner Quiz Only

## 1) Type inference and assignment

```ts
let myName = "Dave";
myName = 2;
```

What will TypeScript complain about?

A. Nothing
B. Type 'number' is not assignable to type 'string'
C. It will convert to string
D. It will throw at runtime

## 2) Union types

Which is valid?

A. `let album: string & number;`
B. `let album: string | number;`
C. `let album: [string, number];`
D. `let album: { name: string };`

## 3) Arrays vs tuple

```ts
let guitars = ["Strat", "Les Paul", 1230];
let myTuple: [string, number, boolean] = ["Dave", 42, true];
```

Which statement is true?

A. Both are the same
B. `guitars` is a tuple and `myTuple` is an array
C. `guitars` is an array with mixed types and `myTuple` is fixed-length
D. Neither is typed

## 4) Optional properties

```ts
type Guitarist = {
  name: string;
  active?: boolean;
  albums: (string | number)[];
};
```

Which object is valid?

A. `{ name: "Eddie", albums: ["A", 1] }`
B. `{ active: true, albums: ["A", 1] }`
C. `{ name: "Eddie", active: "yes", albums: ["A", 1] }`
D. `{ name: "Eddie" }`

## 5) Function parameters

```ts
const addAll = (a: number, b: number, c?: number): number => {
  if (typeof c !== "undefined") return a + b + c;
  return a + b;
};
```

What is true?

A. `c` is always required
B. `c` is optional and must be checked before use
C. It returns `void`
D. It cannot compile

## 6) Default parameters

```ts
const sumAll = (a: number, b: number, c: number = 2): number => a + b + c;
```

Which call is valid?

A. `sumAll(2, 3)`
B. `sumAll(2, 3, 5)`
C. Both A and B
D. Neither

## 7) Rest parameter

```ts
const total = (a: number, ...nums: number[]) =>
  a + nums.reduce((p, c) => p + c, 0);
```

What does it do?

A. Sorts the array
B. Adds the first number plus all remaining numbers
C. Creates an object
D. Throws an error

## 8) `never`

```ts
const createError = (msg: string): never => {
  throw new Error(msg);
};
```

What does `never` mean?

A. The function always returns a value
B. The function never returns normally
C. It is same as `void`
D. It is a string

## 9) Type assertions

```ts
const year = document.getElementById("year") as HTMLSpanElement;
```

Why is this used?

A. To make `year` a string
B. To tell TypeScript the element is an `HTMLSpanElement`
C. To call it asynchronously
D. To stop the page from loading

## 10) Classes

```ts
class Coder {
  private age: number;
  protected lang: string;
}
```

Which statement is true?

A. `age` is accessible in a subclass
B. `lang` is accessible only inside the class
C. `age` is accessible only inside the class
D. Both are available outside the class

## 11) Interface vs class

```ts
class Guitarist implements Musician {
  // ...
}
```

What does this guarantee?

A. It has no methods
B. It matches the required members of `Musician`
C. It is abstract
D. It cannot be instantiated

## 12) Type alias

```ts
type ID = string | number;
let userId: ID = "abc";
```

What is true?

A. `userId` must be a string
B. `userId` can be either string or number
C. `userId` must be a boolean
D. It will fail

---

# Advanced Quiz Only

## 13) readonly and `as const`

```ts
const mixed = ["Gray", 1, false] as const;
```

What is the type?

A. `string[]`
B. `(string | number | boolean)[]`
C. `readonly ["Gray", 1, false]`
D. `number[]`

## 14) Literal types

```ts
let userName: "Dave" | "John" | "Amy";
userName = "Sam";
```

What happens?

A. It compiles
B. TypeScript rejects it
C. It becomes a number
D. It becomes `string[]`

## 15) Enum

```ts
const enum Grade {
  U,
  D,
  C,
  B,
  A,
}
```

What is `Grade.A`?

A. 0
B. 1
C. 4
D. "A"

## 16) Generic function

```ts
const identity = <T>(value: T): T => value;
```

What does this do?

A. Returns always `string`
B. Returns the same type that was passed in
C. Makes `value` readonly
D. Accepts only numbers

## 17) `keyof`

```ts
type Person = { name: string; age: number };
type Keys = keyof Person;
```

What is `Keys`?

A. `string | number`
B. `"name" | "age"`
C. `Person[]`
D. `unknown`

## 18) `Partial` utility type

```ts
type User = { id: number; name: string };
type PartialUser = Partial<User>;
```

What does `PartialUser` become?

A. `{ id: number; name: string }`
B. `{ id?: number; name?: string }`
C. `string`
D. `number[]`

## 19) `ReturnType`

```ts
function makeGreeting() {
  return "Hello";
}
type Result = ReturnType<typeof makeGreeting>;
```

What is `Result`?

A. `string`
B. `number`
C. `void`
D. `boolean`

## 20) `Parameters`

```ts
function add(a: number, b: number) {
  return a + b;
}
type AddParams = Parameters<typeof add>;
```

What is `AddParams`?

A. `[number, number]`
B. `number[]`
C. `string`
D. `unknown`

---

# Practice Questions Only

## Beginner practice

### 1. Variables and type inference

Write a TypeScript variable that is inferred as a number, then show one invalid assignment.

### 2. Union types

Declare a variable that can hold a `string` or `number`, then assign two valid values and one invalid value.

### 3. Arrays and tuples

Create one array and one tuple and explain the difference.

### 4. Optional properties

Create an object type with one optional field and show a valid example with and without it.

### 5. Functions and defaults

Write a function with an optional parameter and a default value.

### 6. `never` and type guards

Write a function using `string | number` and a type guard, then add a `never` branch.

### 7. Classes and inheritance

Create a class with `private` and `protected` members, then show a subclass using the protected member.

## Advanced practice

### 8. Generic function

Write a generic function that returns the same type it receives.

### 9. Utility types

Create a `User` type and use `Partial`, `Pick`, and `Omit` on it.

### 10. Derived types

Write a function and then use `ReturnType` and `Parameters` to derive its output and input types.

---

# Answers Only

1. B
2. B
3. C
4. A
5. B
6. C
7. B
8. B
9. B
10. C
11. B
12. B
13. C
14. B
15. C
16. B
17. B
18. B
19. A
20. A

Beginner practice answers: students should explain that type inference locks a variable to a type, union types allow two or more valid values, arrays allow dynamic values, tuples are fixed-length and ordered, optional props can be omitted, default params provide fallback values, and `never` is used for impossible code paths.

Advanced practice answers: generics preserve input type, utility types transform object shapes, and `ReturnType` / `Parameters` derive types from function signatures.

This version is ready for self-testing without reading the explanations first.
