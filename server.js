console.log("hrllo")
import http from 'http'
import fs from 'fs'
import console from 'console'

let h = http.createServer((req,res)=>{
    if(req.url=='/')
    {
        console.log(req.url)
        fs.readFile('./index.html','utf8',(err,data)=>{
            if(err)
            {
                console.log(err)
            }
            res.write(data)
            res.end("")
            ///console.log(data)
        })
    }
    else if(req.url=='/about')
    {
        console.log(req.url)
        fs.readFile('./about.html','utf8',(err,data)=>{
            if(err)
            {
                console.log(err)
            }
            res.write(data)
            res.end("")
            ///console.log(data)
        })
    }
    else if(req.url=='/contact-me')
    {
        console.log(req.url)
        fs.readFile('./contact-me.html','utf8',(err,data)=>{
            if(err)
            {
                console.log(err)
            }
            res.write(data)
            res.end("")
            ///console.log(data)
        })
    }
    else{
        fs.readFile('./404.html','utf8',(err,data)=>{
            if(err)
            {
                console.log(err)
            }
            res.write(data)
            res.end("")
            ///console.log(data)
        })
    }
     
}).listen(8080)





