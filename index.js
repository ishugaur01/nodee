const app = require('./app.js')
const fs =require('fs');
const http=require('http');
http.createServer(
    (req,resp)=>{
        resp.write("<h1>hello is a world welcome to the unverse</h1>");
        resp.end();
    }
).listen(4500);
 
fs.writeFileSync("hello.txt","it is a unvierse of a world")
console.log("hollo world");
let a =10;
let b =20;
let  c =a+b;
console.log(c);
for(i=0;i<100;i++){
    console.log(i);
}
let number=10;
if(number===10){
    console.log("number is 10");
}
else{
    console.log(" number is 20");
}
let arr=[10,20,30,40];
arr.filter((item)=>{
    console.log(item);
})
let result = arr.filter((item)=>{
    return(item==20);
})
console.log(result);

for(let i =0;i<arr.length;i++){
    console.log(i);
    console.log(arr[i]);
    console.log(i+arr[i]);
}
let obj=[
    {name:'ishu gaur',email:'ishu@com',id:2111},
    {name:'vishu gaur',email:'ishu@com',id:2111},
]
console.log(obj.name);
console.log(app);
console.log(app.x);
console.log(app.y);
console.log(app.a());
console.log(__dirname);
console.log(__filename);