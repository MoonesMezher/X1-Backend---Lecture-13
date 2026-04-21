require("dotenv").config();
// setup
const express = require("express");
const app = express();

const { logger: ll, role } = require("./middlewares");
const logger = require("morgan");

// middleware
app.use(express.json());
/* app.use(ll) */
app.use(logger("dev"))
/* app.use(role("123")) */

const { products } = require("./data")

// get all
app.get("/api/v1/products", [role("123")], (req, res) => {
    res.status(200).json(products)
})
// search (filter)
app.get("/api/v1/products/search", [role("111")], (req, res) => {
    const title = req.query.title;
    
    if(!title) return res.status(400).json("Wrong Input");
    
    return res.status(200).json(products.filter(e => e.title.includes(title)))
})
// get by id
app.get("/api/v1/products/:id", [role("222")], (req, res) => {
    const id = +req.params.id;

    const product = products.find(e => e.id === id);

    if(!product) return res.status(404).json("Not Found");

    return res.status(200).json(product)
})

// listen
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running successfully on: http://localhost:${PORT}`);
});