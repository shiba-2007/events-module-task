const fs=require("fs")
const EventEmmiter=require("events")

const event=new EventEmmiter()

event.on("file",()=>{

    fs.writeFile("riyal.txt","welcome",(err)=>{
        if(err){
            return err
        }
    })

    

})

event.on("folder",()=>{
    fs.unlink("riyal.txt",(err)=>{
        if(err)throw err

    })
})
event.emit("file")
event.emit("folder")


// const express=require("express")

// const app=express()

// app.get("/",(req,res)=>{
//     res.send()
// })