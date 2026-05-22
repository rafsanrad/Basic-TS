//type guard
//in typeof

type TAlphaneumeric=number|string
const add=(num1:TAlphaneumeric,num2:TAlphaneumeric)=>{
    if(typeof num1==='number'&& typeof num2==='number'){
        return num1+num2
    }
    else{
        num1.toString()+num2.toString()
    }
}
add(2,2)//4
add(2,'2')//22
add('2',2)//22
add('2','2')//22

//in typeguard
type TNormalUser={
    name:string
}
type TAdminUser={
    name:string,
    role:"Admin"
}
const getUserInfo=(user:TNormalUser|TAdminUser)=>{
    if('role' in user){
        console.log(`${user.name} and his role is ${user.role}`)
    }else{
        console.log(`${user.name}`)
    }
}
getUserInfo({name:'normal',role:'Admin'})