//constrain-->strict rules deya

type Student={id:number,name:string}

const addStudentToCourse=<T extends Student>(studentInfo:T)=>{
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
const student3={
    id:12,
    name:'kaka',
    hasWatch:true
}

const result=addStudentToCourse(student3)
console.log(result)