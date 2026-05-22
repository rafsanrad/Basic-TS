//access>>modify
class BankAccount{
    readonly userId:number;
    userName:string;
    protected userBalance:number;
    constructor(userId:number,userName:string,userBalance:number){
        this.userId=userId
        this.userName=userName
        this.userBalance=userBalance
    }
    //private kora manei encapsulated kora
    private addBalance(balance:number){
        this.userBalance=this.userBalance+balance
    }
    callHiddedMethod(balance:number){
        this.addBalance(balance)
    }
}

class StudentBankAccount extends BankAccount{
    test(){
        this.userBalance
    }
}

const radBhaiAccount=new BankAccount(111,'rad',20)
radBhaiAccount.callHiddedMethod(100)
console.log(radBhaiAccount)