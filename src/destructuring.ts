//object destructuring

const user={
    id:12,
    name:{
        firstName:'rafsan',
        middleName:'jahin',
        lastName:'rad'
    },
    gender:'male'
}

// const myGender=user.gender
const {gender:myGender,name:{middleName:myMiddleName}}=user  //mygender=name alias
console.log(myGender,myMiddleName)

//Array destructuring
const freinds=['jami','tamim','apon']
const [,,myBestFriend]=freinds //kaje na lagle koma diye skip kora jay.
console.log(myBestFriend)