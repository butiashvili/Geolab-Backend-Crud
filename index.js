const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

const projects = [
    {
        id: 1,
        name: "პორტფოლიო",
        description: "პირადი პორტფოლიოს ვებსაიტი"
    },
    {
        id: 2,
        name: "Task Manager",
        description: "დავალებების მართვის აპლიკაცია"
    },
    {
        id: 3,
        name: "Online Store",
        description: "ონლაინ მაღაზიის პროექტი"
    }
];

const user = {
    name: "Nika",
    age: 17,
    position: "Starter Developer"
};

app.use((req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.originalUrl}`);
    next();
});

app.get('/', (req, res) => {
    res.send('ჩემი ბექენდ სერვერი მუშაობს');
});

app.get('/about', (req, res) => {
    res.send('ჩემი ბექენდ სერვერი მუშაობს');
});

app.get('/user', (req, res) => {
    res.json(user);
});

// --- PROJECTS CRUD ---

app.get('/api/projects', (req, res) => {
    res.status(200).json(projects);
});

app.get('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const project = projects.find(p => p.id === id);

    if (!project) {
        return res.status(404).json({ message: "პროექტი ვერ მოიძებნა" });
    }

    res.status(200).json(project);
});

app.post('/api/projects', (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ message: "ყველა ველი (name, description) სავალდებულოა" });
    }

    const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;

    const newProject = {
        id: newId,
        name,
        description
    };

    projects.push(newProject);
    res.status(201).json(newProject);
});

app.put('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const projectIndex = projects.findIndex(p => p.id === id);

    if (projectIndex === -1) {
        return res.status(404).json({ message: "პროექტი ვერ მოიძებნა" });
    }

    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ message: "ყველა ველი (name, description) სავალდებულოა" });
    }

    projects[projectIndex] = {
        id,
        name,
        description
    };

    res.status(200).json(projects[projectIndex]);
});

app.patch('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const project = projects.find(p => p.id === id);

    if (!project) {
        return res.status(404).json({ message: "პროექტი ვერ მოიძებნა" });
    }

    const { name, description } = req.body;

    if (name !== undefined) project.name = name;
    if (description !== undefined) project.description = description;

    res.status(200).json(project);
});

app.delete('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const projectIndex = projects.findIndex(p => p.id === id);

    if (projectIndex === -1) {
        return res.status(404).json({ message: "პროექტი ვერ მოიძებნა" });
    }

    const deletedProject = projects.splice(projectIndex, 1)[0];
    res.status(200).json({ message: "პროექტი წარმატებით წაიშალა", project: deletedProject });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});