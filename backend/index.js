import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.get('/api/userAuthentication', (req, res) => {
    const userAuthentication = [
        {
            EID: 1,
            name: "Sneha",
            designation: "Software Engineer",
            password: "123",
            role: "employee",
            email: "[EMAIL_ADDRESS]"
        },
        {
            EID: 2,
            name: "Ram",
            designation: "Manager",
            password: "456",
            role: "manager",
            email: "[EMAIL_ADDRESS]"
        },
        {
            EID: 3,
            name: "Rohan",
            designation: "Admin",
            password: "789",
            role: "admin",
            email: "[EMAIL_ADDRESS]"
        }
    ];
    res.json(userAuthentication);
});

app.listen(3000, () => {
    console.log(`Server is running on port 3000`);
});