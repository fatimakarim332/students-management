import  express from "express";
const app = express()
const port = 3000
app.use (express.json())

let students = [
    {
        id: 1,
        name: "Ali",
        age: 20,
        course: "JavaScript"
    },
    {
        id: 2,
        name: "Sara",
        age: 22,
        course: "React"
    },
    {
        id: 3,
        name: "Ahmed",
        age: 21,
        course: "Node.js"
    }
];

// get 1 

app.get('/students', (req, res) => {
res.send(students)
})

// get 2
app.get('/students/:id', (req, res) => {
let std = Number(req.params.id)
let find = students.find((s)=>{
return s.id ===std
})
res.json(find)

})
// post

app.post(`/createStudent`,(req,res)=>{
students.push (req.body)
res.json(students)
})
// delete
app.delete(`/deleteStudent/:id`,(req,res)=>{
let std = Number(req.params.id)
students = students.filter (function (s) {
    return s.id !== std
})
res.json(students)
})

// put

app.put(`/updateStudent/:id`,(req,res)=>{
let paramsID = Number(req.params.id)
let find = students.find(function(s){
return s.id ===paramsID
})
find.id=req.body.id
find.name=req.body.name
find.age=req.body.age
find.course=req.body.course

res.json(students)

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})