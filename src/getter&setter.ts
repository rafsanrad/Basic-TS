// getter //setter
class BankAccount{
    readonly userId:number;
    userName:string;
    protected userBalance:number;
    constructor(userId:number,userName:string,userBalance:number){
        this.userId=userId
        this.userName=userName
        this.userBalance=userBalance
    }
    //balance k set kortese
    // addBalance(balance:number){
    //     return this.userBalance=this.userBalance+balance
    // }
    //setter use korte chai
    set addBalance(amount:number){
        this.userBalance=this.userBalance+amount
    }

    //get korbo
    // getBalance(){
    //     return this.userBalance;
    // }
    //getter use kore get korte chai
    get getBalance(){
        return this.userBalance;
    }
}

const radBhaiAccount=new BankAccount(111,'rad',20)
// radBhaiAccount.addBalance(100)
// console.log(radBhaiAccount.getBalance())
radBhaiAccount.addBalance=100
radBhaiAccount.addBalance=60
console.log(radBhaiAccount.getBalance)