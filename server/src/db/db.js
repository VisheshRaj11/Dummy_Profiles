import mysql from "mysql2";

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password:"vishesh2004",
    database:"mydb"
});

db.getConnection((err,connection) => {
    if(err) {
        console.log("MySQL connection failed ",err);
    }else{
         console.log("Connected to MySQL Database");
         connection.release();
    }
});

export default db;