import { Router } from 'express';
import { createNote, getNotes, deleteNote, requireAuth } from '../controllers/noteController';

const router = Router();

router.post('/', requireAuth, createNote);
router.get('/', requireAuth, getNotes);
router.delete('/:id', requireAuth, deleteNote);

export default router;
