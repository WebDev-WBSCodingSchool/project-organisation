import '#db';
import express from 'express';
import { postRoutes } from './posts/posts.routes.ts';
import { userRoutes } from './users/users.routes.ts';

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

app.use('/users', userRoutes);
app.use('/posts', postRoutes);

app.listen(port, error => {
  if (error) throw error;
  console.log(`\x1b[34mMain app listening at http://localhost:${port}\x1b[0m`);
});
