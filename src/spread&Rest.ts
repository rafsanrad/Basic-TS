//spread operator
const friends=['sajid','arnob','badam']
const clgFreinds=['sajol','rahin','ashraful']
const uniFreinds=['jami','tamim','khusbu']
friends.push(...clgFreinds,...uniFreinds)
console.log(friends)

//rest operator
const sendInvite=(...friends:string[])=>{
    friends.forEach((freind:string)=>
    console.log(`Sent invitation to ${freind}`))
}
sendInvite('maisha','jami','tamim')