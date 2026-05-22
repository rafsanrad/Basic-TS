//oop: instance of type guard/type narrowing
class Person{
    name:string
    constructor(name:string) {
        this.name=name
    }
    getSleep(numOfHours:number){
        console.log(`${this.name} daily sleep ${numOfHours} hr. `)
    }
}
class Student extends Person{
    constructor(name:string){
        super(name)
    }
    doStudy(numOfHours:number){
        console.log(`${this.name} daily study ${numOfHours} hr. `)
    }
}

class Teacher extends Person{
    constructor(name:string) {
        super(name)
    }
    takeClass(numOfHours:number){
        console.log(`${this.name} daily take class ${numOfHours} hr. `)
    }
}

//function guard
const isStudent=(user:Person)=>{
    return user instanceof Student; //user is Student
}
const isTeacher=(user:Person)=>{
    return user instanceof Teacher; //user is Student
}

const getUserInfo=(user:Person)=>{
    //type guard diye check kortesi je user ta pacchi seta ashole kar instance.
    if(isStudent(user)){
        user.doStudy(6)
    }
    else if(isTeacher(user)){
        user.takeClass(5)
    }
    else{
        user.getSleep(10)
    }
}

const student1=new Student('Rad')
const teacher1=new Teacher('Maleq')
const person1=new Person('Dada')
getUserInfo(person1)
getUserInfo(student1)
getUserInfo(teacher1)