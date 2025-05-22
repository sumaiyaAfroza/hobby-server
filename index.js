const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()
const express = require('express');
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

console.log(process.env)

const uri = `mongodb+srv://${process.env.HOBBY_DB}:${process.env.SECRET_KEY}@cluster0.to6i0nk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const hobbyCollection = client.db('hobbyDB').collection('hobbies')

    // app.get('/',async(req,res)=>{
    //   const result = await hobbyCollection.find().toArray()
    //   res.send(result)
    // })

    // app.get('/hobbies/:id',async(req,res)=>{
    //   const id = req.params.id;
    //   const query = {_id: new ObjectId(id)}
    //   const result = await hobbyCollection.findOne(query)
    //   res.send(result)
    // })

    app.post('/hobbies', async(req,res)=>{
      const cutHobby = req.body;
      console.log(cutHobby)
      const result = await hobbyCollection.insertOne(cutHobby)
      res.send(result)
    })

    // app.delete('/hobbies/:id',async(req,res)=>{
    //   const id = req.params.id;
    //   const query = {_id: new ObjectId(id)}
    //   const result = await hobbyCollection.deleteOne(query)
    //   res.send(result)
    // })


    app.put('hobbies/:id', async(req,res)=>{
      const id = req.params.id 
      const filter = {_id: new ObjectId(id)}
      const options = {upsert : true}
      const updateHobby = req.body;
      const updateDoc = {
        $set: updateHobby
      }
      const result = await hobbyCollection.updateOne(filter,updateDoc,options)
      res.send(result)
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.listen(port,()=>{
  console.log(`server ok, ${port}`)
})