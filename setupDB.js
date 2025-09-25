const mysql=require('mysql');

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',

});db.connect(err=>{
    if(err) throw err;
    console.log('Connected to MySQL server');

    db.query('CREATE DATABASE IF NOT EXISTS testdb',(err)=>{
        if(err)throw err;
        console.log('Database created');
        db.query('USE testdb',(err)=>{
            if (err)throw err;

            const cretaeTableQuery=`CREATE TABLE IF NOT EXISTS users(
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            age INT,
            medicines VARCHAR(255),
            address VARCHAR(255),
            )`;
            db.query(cretaeTableQuery,(err)=>{
                if (err)throw err;
                console.log('users table created');
                db.end();
            });
        });
    });
});