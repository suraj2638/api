let express = require("express")

let cors = require("cors")

let { MongoClient } = require("mongodb")

let client = new MongoClient("mongodb+srv://surajkumarsuraj2853:suraj123@cluster0.suelapg.mongodb.net/")

let app = express();

app.use(cors())

app.get("/api",async(req,res)=>{

    await client.connect();

    let db = client.db("suraj_db");

    let collection = db.collection("data");

    let products = await collection.find().toArray();

    res.json(products)

})


app.get("/category",async(req,res)=>{

    await client.connect();

    let db = client.db("suraj_db");

    let collection = db.collection("category");

    let products = await collection.aggregate([
        {
            $project:{
                _id:0
            }
        },
        {
            $lookup:{
                from:"data",
                localField:"id",
                foreignField:"cat_id",
                as:"products"

            }
        }
    ]
    ).toArray();

    res.json(products)

})

app.listen(5600)