//keyof: type operator

type RichPeoplesVehicle = {
  car: string;
  bike: string;
  cng: string;
};
type MyVehicle1 = "car" | "bike" | "cng";
type MyVehicle2 = keyof RichPeoplesVehicle;

const myVehicle: MyVehicle2 = "cng";



//main part under this line.
type User={
    id:number,
    name:string,
    address:{
        city:string
    }
}
const user:User = {
  id: 22,
  name: "rad",
  address: {
    city: "dhaka",
  },
};

// const myId=user.id
// const myId = user["id"];
// const myName = user["name"];
// const address = user["address"];
// console.log({ myId, myName, address });

const getPropertyFromObj = <X>(obj: X, key: keyof X) => {
  return obj[key];
};
const result1 = getPropertyFromObj(user, "name");
console.log(result1)

const product={
    brand:'hp'
}
const student={
    id:123,
    class:'four'
}
const result2=getPropertyFromObj(product,'brand')
const result3=getPropertyFromObj(student,'id')

console.log(result2,result3)
