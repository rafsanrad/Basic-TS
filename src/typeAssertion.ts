//TS er theke beshi bujhai hoilo type assertion.

// let anything:any;
// anything='rad';

const kgToGmConverter=(input:string|number):string|number|undefined=>{
    if(typeof input==='number'){
        return input*1000;
    }
    else if(typeof input ==='string'){
        const [value]=input.split(" ");
        return `Converted output is: ${Number(value)*1000}`;
    }
}
const result1=kgToGmConverter(2) as number
const result2=kgToGmConverter("2 kg") as string
console.log({result1},{result2})

//example
type customError={
    message:string
}
try {
} catch (error) {
    console.log((error as customError).message)
}
//amra jani je error msg ta string e hbe ,tai type ta nijei define korlam string hisebe,number ba undefined toh rakhar dorkar nai,eta type assertion or type narrower.
