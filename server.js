const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const DATA_FILE = 'events.json';

let events = [];
if (fs.existsSync(DATA_FILE)) {
  events = JSON.parse(fs.readFileSync(DATA_FILE));
}

function saveEvents() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(events, null, 2));
}

app.get('/events', (req, res) => res.json(events));

app.post('/events', (req, res) => {
  const event = { id: uuidv4(), ...req.body };
  events.push(event);
  saveEvents();
  res.json(event);
});

app.get('/events/today', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const todayEvents = events.filter(e =>
    e.startDate <= today && e.endDate >= today
  );
  res.json(todayEvents);
});

app.get('/', (req, res) => res.sendFile(__dirname + '/public/index.html'));
app.get('/view', (req, res) => res.sendFile(__dirname + '/public/view.html'));

app.listen(3800, () => console.log('Server running on http://localhost:3800'));