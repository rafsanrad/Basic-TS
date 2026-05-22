//mapped types
//map 
const arrayOfNum: number[] = [2, 3, 4];
const arrayOfStr: string[] = ["2", "3", "4"];
const arrayOfStringUsingMap: string[] = arrayOfNum.map((num) => num.toString());
console.log(arrayOfStringUsingMap);

type AreaOfNum = {
  height: number;
  width: Number;
};
type height = AreaOfNum["height"];
// type AreaOfStr = {
//   height: string;
//   width: string;
// };



//mapped types dynamically
type Area<T> = {
  [key in keyof T]: T[key];
  //key >> height >> string
  //key >>width >>number
};

/*
T means >> { height: string; width: number }
T['width']=number
*/

const area1: Area<{ height: string; width: number }> = {
  height: "50",
  width: 40,
};
