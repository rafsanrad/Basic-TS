type User={
    id:number;
    name:{
        firstName:string;
        lastName:string;
    };
    contactNo:string;
    gender:'male'|'female'; // | means union
    address:{
        division:string;
        city:string;
    }
}

const user1: User = {
  id: 123,
  name: {
    firstName: "rafsan",
    lastName: "rad",
  },
  contactNo: "0123",
  gender: "male",
  address: {
    division: "DHaka",
    city: "Tangail",
  },
};
const user2:User = {
  id: 124,
  name: {
    firstName: "rafsan",
    lastName: "babu",
  },
  contactNo: "0123",
  gender: "male",
  address: {
    division: "DHaka",
    city: "Dhaka",
  },
};
