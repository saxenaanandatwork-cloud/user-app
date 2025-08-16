// import express from 'express';
// import bodyParser from 'body-parser';
// import userRoutes from './routes/UserRoutes';

// const app = express();

// app.use(bodyParser.urlencoded({extended : true}));      // takes url-encoded data, doesn't recognise JSON format properly

// app.use(userRoutes);

// export default app;
import express from 'express';
const bodyParser = require('body-parser')
import userRoutes from './routes/UserRoutes';

const app = express();
app.use(bodyParser.urlencoded({extended: true}));

app.use(userRoutes);

export default app;