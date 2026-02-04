

//part 2

const http = require("node:http");
const fs = require("node:fs");


function readUsers() {
    const data = fs.readFileSync("data.json", 'utf8');
     return JSON.parse(data);
}

function writeUsers(users) {
    fs.writeFileSync("data.json", JSON.stringify(users, null, 2));
}

const server = http.createServer((req,res) => {

  const {method,url} = req;
//get all users 
  if(method === "GET" && url === "/users"){
    let data = fs.readFileSync("data.json");
    res.writeHead(200,{"Content-Type":"application/json"});
    res.write(data);
    res.end();
    return;
  }
//get user by id
  if(method === "GET" && url.startsWith("/users/")){
    const id = parseInt(url.split("/")[2]);
    let mydata = readUsers();
    const user = mydata.find(u => u.id === id); 
    if(!user){
      res.writeHead(404,{"Content-Type":"application/json"});
      res.write(JSON.stringify({message:"User not found"}));
      res.end();
      return;
      } 
    else{
      res.writeHead(200,{"Content-Type":"application/json"});
      res.write(JSON.stringify(user));
      res.end();
      return;
    }
  }
  //add user
  if(method === "POST" && url === "/users"){
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      console.log(body);
    }); 
    req.on("end", () => {
      const newUser = JSON.parse(body);
      let mydata = readUsers();

      const exists = mydata.find(u => u.email === newUser.email);
    if (exists) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Email already exists" }));
      return;
    }

      mydata.push(newUser);
      writeUsers(mydata);
      res.writeHead(201,{"Content-Type":"application/json"});
      res.write(JSON.stringify(newUser));
      res.end(JSON.stringify({message:"User added successfully"}));
     

    });
    return;

  }

//update user
  if(method === "PATCH" && url.startsWith("/update")){
    let body = "";
     const id = parseInt(url.split("/")[2]);
    req.on("data", (chunk) => {
      body += chunk;
      console.log(body);
    });
    req.on("end", () => {
    const updatedUser = JSON.parse(body);
    let mydata = readUsers();
    const user = mydata.find(u => u.id === id);
   if(!user){
    res.writeHead(404,{"Content-Type":"application/json"});
    res.write(JSON.stringify({message:"User not found"}));
    res.end();
    return;
   }else{
    Object.assign(user, updatedUser);
    writeUsers(mydata);
    res.writeHead(200,{"Content-Type":"application/json"});
    res.write(JSON.stringify(user));
    res.end(JSON.stringify({message:"User updated successfully"}));
   }
   

  })
}

//delete user
if (method === "DELETE" && url.startsWith("/delete/")) {
  const id = parseInt(url.split("/")[2]);
  const users = readUsers();

  const user = users.find(u => u.id === id);

  if (!user) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "User not found" }));
    return;
  }

  users.splice(user, 1);
  writeUsers(users);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "User deleted successfully" }));
  return;
}

});
const port = 3000;
server.listen(port, () => {
  console.log("Server is listening on port",port);
});