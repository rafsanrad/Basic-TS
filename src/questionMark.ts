//? ->ternery operator:decision making

const biyerJogggo=(age:number)=>{
    const result=age>=21? 'You are eligible':'you are not eligible'
    console.log(result)
}
biyerJogggo(20)

//?? ->nullish coalesing operator: null/undefined

const theme=undefined
const selectedTheme=theme??'light'
console.log(selectedTheme)

//?. ->optional chaining

const user:{
    name:string;
    address:{
        city:string;
        postalCode?:number;
    }
}={
    name:'rafsan',
    address:{
        city:'dhaka'
    }
}
const postalCode=user?.address?.postalCode
console.log(postalCode)

//react e optional chaining use korle website ta crash korena.