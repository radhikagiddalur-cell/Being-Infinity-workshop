const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

const users = [
     {
        "id": 1,
        "name": "John Doe",
        "image": "john.png",
        "gender": "Male"
    },
    {
        "id": 2,
        "name": "Jane Smith",
        "image": "jane.png",
        "gender": "Female"
    }
    
]
app.use(express.static("frontend"));
app.use(express.json());

app.get("/api/users/randomuser", function(req, res) {
    if(users.length === 0) {
        return res.status(200).json({"message": "No users found"});
    }
    var randomIndex = Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomIndex]);
});

app.get("/api/users", function(req, res) {
    if(users.length === 0) {
        return res.status(200).json({"message": "No users found"});
    }
    return res.status(200).json(users);
});
function findIndex(id) {
    for(var i=0; i<users.length; i++) {
        if(users[i].id === id) {
            return i;
        }
    }
    return -1;
}
var newId = 3;
app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index === -1) {
        return res.status(404).json({"message": "User not found"});
    }
    return res.status(200).json(users[index]);
});
function FindIndex(id) {
    for(var i=0; i<users.length; i++) {
        if(users[i].id === id) {
            return i;
        }
    }
    return -1;
}


app.post("/api/users", function(req, res) {
    if(!req.body.name) {
        return res.status(400).json({"message": "Name is required"});
    }
    if(!req.body.image) {
        return res.status(400).json({"message": "Image is required"});
    }
    if(!req.body.gender) {
        return res.status(400).json({"message": "Gender is required"});
    }
    const newUser = {
        "id" : newId++,
        "name": req.body.name,
        "image": req.body.image,
        "gender": req.body.gender
    }
    users.push(newUser);
    return res.status(201).json({"message": "User created successfully", "user": newUser});
    

});

app.patch("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = FindIndex(id);
    if(index === -1) {
        return res.status(404).json({"message": "User not found"});
    }
    if(req.body.name) {
        users[index].name = req.body.name;
    }
    if(req.body.image) {
        users[index].image = req.body.image;
    }
    if(req.body.gender) {
        users[index].gender = req.body.gender;
    }
    return res.status(200).json({"message": "User updated successfully", "user": users[index]});
});

app.delete("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = FindIndex(id);
    if(index === -1) {
        return res.status(404).json({"message": "User not found"});
    }
    const deletedUser = users[index];
    users.splice(index, 1);
    return res.status(200).json({"message": "User deleted successfully", "user": deletedUser});
});     



app.listen(port,function(){
    console.log("Server is running on port: http://localhost:" + port);
});