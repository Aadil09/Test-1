const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const fs = require('fs');
const { exec } = require('child_process');
const cors = require('cors');
const logger = console;

// 1. Broken Access Control: CORS Wildcard Origin
app.use(cors({ origin: '*' }));

// 2. Security Misconfiguration: Debug Mode Enabled
const config = { debug: true, rejectUnauthorized: false };

app.post('/login', (req, res) => {
    // 3. Sensitive Data Exposure: Hardcoded Password
    const dbConfig = { password: 'admin123' };
    
    // 4. Sensitive Data Exposure: Weak Cryptographic Algorithm (MD5)
    const hash = crypto.createHash('md5').update(req.body.password).digest('hex');
    
    // 5. Sensitive Data Exposure: Sensitive Data Logged
    logger.info('User login attempt', { email: req.body.email, password: req.body.password });
    
    // 6. Injection: SQL Injection via String Concatenation
    const query = 'SELECT * FROM users WHERE email = ' + req.body.email;
    db.query(query, (err, user) => {
        if (user) {
            const token = jwt.sign({ id: user.id }, 'secret');
            // 7. Broken Authentication: Insecure Cookie
            res.cookie('session', token);
            res.send('Logged in');
        }
    });
});

app.get('/download', (req, res) => {
    // 8. Broken Access Control: Path Traversal
    fs.readFile(req.query.filename, (err, data) => {
        res.send(data);
    });
});

app.get('/ping', (req, res) => {
    // 9. Injection: Command Injection via exec()
    exec('ls ' + req.query.path, (err, stdout) => {
        res.send(stdout);
    });
});

app.get('/profile', (req, res) => {
    const token = req.headers.authorization;
    // 10. Broken Authentication: JWT Verification Skipped
    const payload = jwt.decode(token);
    res.send(payload);
});
