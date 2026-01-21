const fs = require("fs");

fs.writeFile("hellofile.txt","learning system",
    (error)=>{
        if(error){
           console.log("error in creating the file");

      }else{
            console.log("file is created")
        }
 }

)
fs.readFile("hellofile.txt",'utf-8',(error,data)=>{
    if(error){
        console.log("error in reading the file")
    }else{
        console.log("file data:",data);
    }
})