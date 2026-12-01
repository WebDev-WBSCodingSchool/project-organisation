import { Router } from 'express';
import { createUser, deleteUser, getUserById, getUsers, updateUser } from './users.controller.ts';

export const userRoutes = Router();

userRoutes.route('/').get(getUsers).post(createUser);
userRoutes.route('/:id').get(getUserById).put(updateUser).delete(deleteUser);
