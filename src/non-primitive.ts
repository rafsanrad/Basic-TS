//non-primitive-->Array,Object
let mixedArr: (string | number)[] = ["eggs", 12, "milk", 1, "sugar", 2];
mixedArr.push("chanachur");
mixedArr.push(3);
console.log(mixedArr);

//ts-tuple
//tuple maane just couple type,,same style e repeat hbe.
let destination: [string, string, number] = ["dhaka", "chittagong", 8];
let coOrdinate: [number, number] = [20, 30];

//reference/non-primitive-->object
let user: {
  firstName: string;
  middleName?: string; //? means its optional,not required.
  lastName: string;
  isMarried:boolean;
  organization:'Good Man';//value=>type;literal type
} = {
  firstName: "Rafsan",
  lastName: "Rad",
  isMarried: false,
  organization:'Good Man'
};
console.log(user);
