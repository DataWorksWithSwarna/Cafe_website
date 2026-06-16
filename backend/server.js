const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(cors());
app.use(express.json());


// TEST ROUTE
app.get('/', async (req, res) => {

    try {

        const result = await pool.query('SELECT NOW()');

        res.json(result.rows);

    } catch (err) {

        console.error(err.message);

    }

});


// GET EVENTS
app.get('/events', async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT *
            FROM events
            ORDER BY
                CASE
                    WHEN event_date >= CURRENT_DATE THEN 0
                    ELSE 1
                END,
                event_date ASC
        `);

        res.json(result.rows);

    } catch (err) {

        console.error(err.message);

    }

});


app.listen(5000, () => {
    console.log('Server running on port 5000');
});

//REGISTRATIONS
app.post('/register', async (req, res) => {

    try {

        console.log(req.body);

        const {
            name,
            email,
            phone,
            event_id
        } = req.body;

        await pool.query(
            `
            INSERT INTO registrations
            (name, email, phone, event_id)
            VALUES ($1, $2, $3, $4)
            `,
            [
                name,
                email,
                phone,
                event_id
            ]
        );

        res.json({
            success: true
        });

    } catch (err) {

        console.error(err.message);

        res.status(500).json({
            success: false
        });

    }

});