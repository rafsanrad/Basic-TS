class Person{
  name: string;
  age: number;
  address: string;
  constructor(name: string, age: number, address: string) {
    this.name = name;
    this.age = age;
    this.address = address;
  }
  getSleep(numOfHours: number) {
    console.log(`${this.name} ${numOfHours} ghonta ghumay`);
  }
}

class Student extends Person {
    roll:number;
    constructor(name:string,age:number,address:string,roll:number){
        super(name,age,address)
        this.roll=roll
    }
}
const student1 = new Student("Mr Rad", 22, "Bangladesh",12);
student1.getSleep(9);

class Teacher extends Person{
  designation: string; //own
  constructor(name:string,age:number,address:string,designation: string) {
    super(name,age,address)
    this.designation = designation;
  }
  //own method
  takeClass(numOfClass: number) {
    console.log(`${this.name} ${numOfClass} ghonta class ney.`);
  }
}
const teacher1 = new Teacher("Mr kaka", 28, "Bd", "lecturer");

