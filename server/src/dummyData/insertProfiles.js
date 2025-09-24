import db from "../db/db.js";
import {profiles} from "./dummyData.js";


 export const insertProfiles = () => {
    const sql = `INSERT INTO users (id, name, headline, location, connections, profileUrl) VALUES ?`;

    const values = profiles.map((profile) => [
        profile.id,
        profile.name,
        profile.headline,
        profile.location,
        profile.connections,
        profile.profileUrl
    ]);

    db.query(sql, [values], (err, result) => {
        if(err) throw err;
        console.log("Number of records inserted: " + result.affectedRows);
    })
}
