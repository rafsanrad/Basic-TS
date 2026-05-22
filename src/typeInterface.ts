type User = {
  name: string;
  age: number;
};

//interface: only work for Object type--> array,object,function 
interface IUser {
  name: string;
  age: number;
}

type Role = {
  role: "admin" | "user";
};

type UserWithRole = User & Role;
interface IUserWithRole extends IUser{
    role:'user'|'admin', //Iuser object k extends kortese ba add kortese role property dara.
}

const user1: IUserWithRole = {
  name: "rafsan",
  age: 21,
  role: "user",
};
const user2: IUser = {
  name: "rad",
  age: 22,
};

//function (using interface)
type Add=(num1:number,num2:number)=>number
interface IAdd{
    (num1:number,num2:number):number
}
const add:IAdd=(num1,num2)=>num1+num2;