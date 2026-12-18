
const http = require('http');

const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Amrani', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'Bennani', prenom: 'Salma', filiere: 'ID' },
    { id: 4, nom: 'Fassi', prenom: 'Omar', filiere: 'DEV' },
    { id: 5, nom: 'Tazi', prenom: 'Meryem', filiere: 'ID' }
];

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/') {
        res.end('Bienvenue dans Student API');

    } else if (req.method === 'GET' && req.url === '/students') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(students));

    } else if (req.method === 'GET' && req.url === '/about') {
        res.end('Application de gestion des etudiants');

    } else if (req.method === 'GET' && req.url === '/health') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
            status: 'OK',
            message: 'Server is running'
        }));

    } else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }

});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Student API running on port ${PORT}`);
});
