import { Request, Response } from 'express';
import { Note } from '../models/Note';
import jwt from 'jsonwebtoken';

// Middleware to extract userId from JWT
export const requireAuth = (req: Request, res: Response, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;
    // @ts-ignore
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

export const createNote = async (req: Request, res: Response) => {
  const { title, content } = req.body;
  // @ts-ignore
  const userId = req.userId;
  if (!title || !content) return res.status(400).json({ message: 'Title and content required' });
  try {
    const note = await Note.create({ user: userId, title, content });
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getNotes = async (req: Request, res: Response) => {
  // @ts-ignore
  const userId = req.userId;
  try {
    const notes = await Note.find({ user: userId }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteNote = async (req: Request, res: Response) => {
  // @ts-ignore
  const userId = req.userId;
  const { id } = req.params;
  try {
    const note = await Note.findOneAndDelete({ _id: id, user: userId });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
