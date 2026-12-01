const express = require("express")

const app = express()

let books =[
    { id: 0, title: "Hello", author: "2y 7ad"},
    { id: 1, title: "Welcome", author: "3mtan"}
]

let nextid = 2;

app.get("/books", (req,res) => {
    res.send(books)
})

app.get("/books/:id", (req, res) =>{
    const id = req.params.id
    const book = books[id]

    if(!book){
        res.send("404: NOT FOUND")
    }else{
        res.send(book)
    }
})

app.post("/books", (req, res) =>{
    const {title, author} = req.body
    if (!title || !author){
        res.send("400: Title and author are required")
    }else{
        const newbook = {id: nextid++, title, author}
        books.push(newbook)
        res.send("201\n" +  newbook)
    }
})

app.delete("/books/:id", (req, res) =>{
    const id = req.params.id
    if (id < 0 || id > (nextid -1)){
        res.send("404: NOT FOUND")
    }else{
        const [deletedBook] = books.splice(id, 1)
        res.send("Book Deleted\n" + deletedBook)
    }
})


app.listen(5000, () => {
    console.log("Server running on 5000")
})