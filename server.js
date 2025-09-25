const http=require('http');
const mysql=require('mysql2');
const url =require('url');

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database: 'testdb'
});
db.connect(err => {
    if (err)throw err;
    console.log('connection to MySQL database');
});


const server=http.createServer((req,res) =>{
    const parsedUrl=url.parse(req.url,true);
    const pathname=parsedUrl.pathname;
   const method=req.method;
   const query=parsedUrl.query;
//read
if (pathname === '/users' && method === 'GET') {
    console.log('GET /users request received');
    db.query('SELECT * FROM patients', (err, results) => {
        if (err) {console.log('DB Error:',err);
        res.writeHead(200, {'Content-Type':'text/plain'});
        res.end('Database error');
        return;
    }
    res.writeHead(200,{'Content-Type':'application/json'});
    res.end(JSON.stringify(results));
});
}
//add
else if(pathname==='/add'&& method==='GET'){
    const{name,age,medicines,address}=query;

    if (!name || !age || !medicines || !address){
        res.writeHead(400, {'Content-Type':'application/json'});
            res.end(JSON.stringify({ error: 'Please provide all fields' }));
            return;
    }
        db.query(
                'INSERT INTO patients (name, age, medicines, address) VALUES (?, ?, ?, ?)',
         [name, age, medicines, address], (err, result) => {
            if (err) throw err;
            res.writeHead(200, {'Content-Type':'text/plain'});
            res.end( 'patient added successfully!' );
        });
    }
//delete
else if (pathname==='/delete'&& method==='GET'){
    const {id}=query;
    if(!id){
        res.writeHead(400,{'Content-Type':'application/json'});
        res.end('Missing patient id!');
        return;
    }
    db.query('DELETE FROM patients WHERE id=?',[id],(err,results)=>{
        if(err)throw err;
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end('Patient deleted successfully!');
    });
 }
//update
else if(pathname==='/update'&& method==='GET'){
    const{id,name,age,medicines,address}=query;
    if(!id||!name||!age||!medicines||!address){
        res.writeHead(400,{'Content-Type':'application/json'});
        res.end('Missing parameters!');
        return;
    }
    db.query('UPDATE patients SET name=?,age=?,medicines=?,address=? WHERE id=?',
        [name,age,medicines,address,id],
        (err,results)=>{
            if(err){
            res.writeHead(500,{'Content-Type':'text/plain'});
            res.end('Database error');
            return;
        }
        res.writeHead(200, {'Content-Type':'text/plain'});
    res.end('Patient updated successfully!');
    }
    );
}
else{
        res.writeHead(404,{'Content-Type':'text/plain'});
        res.end('Not Found');
    }
});
server.listen(4000,()=>{
    console.log('server running on port 4000');
});