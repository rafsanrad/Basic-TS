//generics=dynamically generalize kora:Generic

type GenericArray<T>=Array<T>;
// const freinds:string[]=['rafsan','jahin','rad']
//  same under this line.
const friends:GenericArray<string>=['rafsan','jahin','rad']
const roll:GenericArray<number>=[1,2,3]
const isEligible:GenericArray<boolean>=[true,false,true]


//Array
type Coordinates<X,Y>=[X,Y]
const coordinates1:Coordinates<number,number>=[20,30]
const coordinates2:Coordinates<string,string>=['20','30']

//Array of object
const userList:GenericArray<{name:string,age:number}>=[
    {
        name:'Rafsan',
        age:22
    },
    {
        name:'Rad',
        age:21
    }
]