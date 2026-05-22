//union 
// union is like or operator
type UserRole='admin'|'user'
const getDashboard=(role:UserRole)=>{
    if(role==='admin'){
        return "Admin Dashboard"
    }
    else if(role==='user'){
        return "User Dashboard"
    }
    else{
        return "Guest Dashboard"
    }
}
getDashboard('admin')

//intersection
//its like and operator
type Employee={
    id:string;
    name:string;
    phnNo:string;
}
type Manager={
    designation:string;
    teamSize:number;
}
type EmployeeManager=Employee & Manager
const me: EmployeeManager={
    id:'123',
    name:'rafan',
    phnNo:'0123',
    designation:'student',
    teamSize:10,
}