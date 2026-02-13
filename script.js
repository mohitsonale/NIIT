const prompt=require('prompt-sync')();

console.log("dattebayo oni cha")

let name="mohit sonale";

console.log(10+20)
console.log(20-10)
console.log(10*20)
console.log(10/20)
console.log(10**20)

let ans="";

for(let i=0;i<4;i++){
    ans=ans+Math.floor(Math.random()*10);
}

console.log(ans)

console.log(Math.floor(Math.random()*10))
let marks=prompt("enter your marks:")


if(marks<=35){
    console.log("fail")
}
else if(marks>=35){
    console.log("pass")

}
else{
    console.log("mid-range")
}