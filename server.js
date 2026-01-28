const express = require('express');
const app = express();
const PORT = 3000;

// Middleware för att läsa JSON i request body
app.use(express.json());

// ===== STATE I RAM =====
let todos = [];
let nextId = 1;

// ===== ROUTES =====

// GET alla todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST skapa ny todo
app.post('/api/todos', (req, res) => {
  const title = req.body.title;

  if (!title) {
    res.status(400).json({ error: 'Title krävs' });
    return;
  } else if(typeof title != "string") {
    res.status(400).json({ error: 'Datatypen måste vara en sträng' });
    return;
  } else if(title.length < 3) {
    res.status(400).json({ error: 'Strängen måste vara minst 3 tecken.' });
    return;
  }



  const todo = {
    id: nextId,
    title: title,
    done: false
  };

  nextId++;
  todos.push(todo);

  res.status(201).json(todo);
});

// PUT uppdatera todo
app.put('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    res.status(404).json({ error: 'Todo hittades inte' });
    return;
  }

  if (req.body.title !== undefined) {
    todo.title = req.body.title;
  }

  if (req.body.done !== undefined) {
    todo.done = req.body.done;
  }

  res.json(todo);
});

// DELETE ta bort todo
app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: 'Todo hittades inte' });
    return;
  }

  const deleted = todos.splice(index, 1);
  res.json(deleted[0]);
});

// Starta servern
app.listen(PORT, () => {
  console.log(`Todo API körs på http://localhost:${PORT}`);
});
