// const createArrayWithString=(value:string)=>[value]
// const createArrayWithNumber=(value:number)=>[value]
// const createArrayWithObject=(value:{id:number,name:string
// })=>{
//     return [value];
// }

const createArraywithGeneric=<T>(value:T)=>{
    return [value]
}

const arrString=createArraywithGeneric('goru')
const arrNum=createArraywithGeneric(222)
const arrObj=createArraywithGeneric({
    id:123,
    name:'next level'
})

//tuple
const createArrayWithTuple=(param1:string,param2:string)=> [param1,param2]

const createArrayTupleWithGeneric=<X,Y>(param1:X,param2:Y)=> [param1,param2]

const res1=createArrayTupleWithGeneric(222,'rad')
const res2=createArrayTupleWithGeneric(true,{name:'rafsan'})


//
const addStudentToCourse=<T>(studentInfo:T)=>{
    return {
        course:'next level',
        ...studentInfo,
    }
}

const student1={
    id:123,
    name:'rad',
    hasPen:true
}
const student2={
    id:321,
    name:'jami',
    isMarried:false
}

const result=addStudentToCourse(student2)
console.log(result)