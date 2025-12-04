import db from "../config/db.js";

//menampilkan
export const getUsers = (req,res) => {
    db.query("SELECT * from user",(err, results) => {
        if(err) {
            return res.status(500).json({
                message: err,
            });
        }

        res.json(results);
    });
};
//create data user

//show data user

//edit data user

//delete data user
