const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// middleware
// pass : QsV4a7H9UNILpbTc
app.use(cors());
app.use(express.json());

// 
const uri = "mongodb+srv://crudUser:QsV4a7H9UNILpbTc@cluster0.tqpiihv.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
    try{
        await client.connect();

        const database = client.db('usersDb');
        const userCollection = database.collection('users')

        app.post('/users', async (req, res) => {
            console.log('data in the server',req.body);
            const newUser = req.body;
            const result = await userCollection.insertOne(newUser);
            res.send(result);
        })

        await client.db("admin").command({ ping: 1 });
         console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally{

    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Simple Crud Server Running')
})

app.listen(port, () => {
    console.log(`simple crud server funning on ${port}`)
})

