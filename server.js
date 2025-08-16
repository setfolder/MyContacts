const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();

// Connecting to SQLite
const db = new sqlite3.Database('./database.db', (err)=>{
    if (err) {
        console.error('SQLite connection error:', err.message);
    } else {
        console.log('Connected to SQLite');
    }
});

// Create a table if it does not exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        phone TEXT,
        company TEXT,
        position TEXT,
        email TEXT,
        address TEXT,
        date TEXT
    )`);
});

// Insert data (once)
db.get("SELECT COUNT(*) as count FROM contacts", (err, row)=>{
    if (row.count === 0) {
        db.run("INSERT INTO contacts (name, phone, company, position, email, address, date) VALUES ('Michael Johnson', '+19111234567', 'Rumba', 'Marker', 'pom@gmail.com', 'Tokyo', '2025-01-01'), ('Emily Davis', '+19222334455', 'Salsa', 'Ruler', 'opas@gmail.com', 'Chicago', '2025-01-02'), ('James Miller', '+19333445566', 'Tango', 'Worker', 'fert@gmail.com', 'London', '2025-01-02')");
    }
});

app.use( express.json() );

// Getting all contacts
app.get('/api/contacts', (request, response)=>{
    db.all('SELECT * FROM contacts', (err, rows)=>{
        if (err) {
            response.status(500).json({ error: 'Error getting data' });
        } else {
            response.json(rows);
        }
    });
});

// Adding a new contact
app.post('/api/contacts', (request, response)=>{
    const { name, phone, company, position, email, address, date } = request.body;
    if (!name) return response.status(400).json({ error: 'Enter at least the Name' });
    db.run( 'INSERT INTO contacts (name, phone, company, position, email, address, date) VALUES (?, ?, ?, ?, ?, ?, ?)', [name, phone, company, position, email, address, date], function (err) {
        if (err) {
            response.status(500).json({ error: 'Error writing to database' });
        } else {
            response.json({ id: this.lastID, message: 'The contact added' });
        }
    });
});

// Deleting a contact
app.delete('/api/contacts/:id', (request, response)=>{
    const { id } = request.params;
    db.run('DELETE FROM contacts WHERE id = ?', [id], (err)=>{
        if (err) {
            response.status(500).json({ error: 'Error deleting' });
        } else {
            response.json({ message: 'Contact deleted' });
        }
    });
});

// Update contact
app.put('/api/contacts/:id', (request, response)=>{
    const { id } = request.params;
    const { name, phone, company, position, email, address, date } = request.body;
    if (!name) return response.status(400).json({ error: 'Enter at least the Name' });
    db.run( 'UPDATE contacts SET name = ?, phone = ?, company = ?, position = ?, email = ?, address = ?, date = ? WHERE id = ?', [name, phone, company, position, email, address, date, id], (err)=>{
        if (err) {
            response.status(500).json({ error: 'Update error' });
        } else {
            response.json({ message: 'Contact updated' });
        }
    });
});

// Send a web page
app.get('/opa', (request, response)=>{
    response.sendFile( path.join(__dirname, 'pages', 'index.html') );
});

// Sharing the static files such as styles and images
app.use(  express.static( path.join(__dirname, 'pages') )  );

// Forwarding other addresses
app.use( (request, response)=>{
    response.sendFile( path.join(__dirname, 'pages', 'index.html') );
});

// Start the server
const port=3000;
app.listen(  port, ()=>{ console.log(`The server is running on http://localhost:${port}`) }  );
