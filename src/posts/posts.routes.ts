import { Router } from 'express';
import { createPost, deletePost, getPostById, getPosts, updatePost } from './posts.controller.ts';

export const postRoutes = Router();

postRoutes.route('/').get(getPosts).post(createPost);
postRoutes.route('/:id').get(getPostById).put(updatePost).delete(deletePost);
