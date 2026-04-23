const mongoose=require('mongoose')

const CONNECTION_STRING=process.env.connection_string

mongoose.connect(CONNECTION_STRING).then(res=>{
    console.log("MongoDb atlas connected to BSserver");
    
}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})

