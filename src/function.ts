// Function
//arrow function,normal function
function addNormal(num1:number,num2:number):number{
    return num1+num2;
}
addNormal(2,2)

const addArrow=(num1:number,num2:number):number=>num1+num2
addArrow(3,3)

//object=>Function=>Method
const poorUser={
    name:'Rad',
    balance:10,
    addBalance(value:number):number{
        const totalBalance=this.balance+value
        return totalBalance
    }
}
poorUser.addBalance(100)

//map function-->callback function in loop
const arr:number[]=[1,2,4,6]
const sqrArr=arr.map((elem:number):number=>elem*elem)

