import { Request, Response, NextFunction } from 'express';
import { getPool, sql } from '../db/connection';
import {
  createTicketSchema,
  updateTicketSchema,
  ticketFiltersSchema,
} from '../validators/ticket.validator';
import { Ticket } from '../types/ticket';

export const getAllTickets = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filters = ticketFiltersSchema.parse(req.query);
    const pool = await getPool();
    const request = pool.request();

    let query = `SELECT * FROM tickets WHERE 1=1`;

    if (filters.search) {
      query += ` AND title LIKE @search`;
      request.input('search', sql.NVarChar, `%${filters.search}%`);
    }
    if (filters.status) {
      query += ` AND status = @status`;
      request.input('status', sql.NVarChar, filters.status);
    }
    if (filters.priority) {
      query += ` AND priority = @priority`;
      request.input('priority', sql.NVarChar, filters.priority);
    }

    query += ` ORDER BY created_at DESC`;

    const result = await request.query<Ticket>(query);

    res.json({ success: true, data: result.recordset });
  } catch (err) {
    next(err);
  }
};

export const getTicketById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const pool = await getPool();

    const result = await pool
      .request()
      .input('id', sql.Int, parseInt(id))
      .query<Ticket>(`SELECT * FROM tickets WHERE id = @id`);

    if (result.recordset.length === 0) {
      res.status(404).json({ success: false, message: 'Ticket not found' });
      return;
    }

    res.json({ success: true, data: result.recordset[0] });
  } catch (err) {
    next(err);
  }
};

export const createTicket = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = createTicketSchema.parse(req.body);
    const pool = await getPool();

    const result = await pool
      .request()
      .input('title', sql.NVarChar(255), body.title)
      .input('description', sql.NVarChar(sql.MAX), body.description ?? null)
      .input('status', sql.NVarChar(20), body.status)
      .input('priority', sql.NVarChar(10), body.priority).query<Ticket>(`
        INSERT INTO tickets (title, description, status, priority)
        OUTPUT INSERTED.*
        VALUES (@title, @description, @status, @priority)
      `);

    res.status(201).json({ success: true, data: result.recordset[0] });
  } catch (err) {
    next(err);
  }
};

export const updateTicket = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = updateTicketSchema.parse(req.body);
    const pool = await getPool();
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const setClauses: string[] = ['updated_at = GETDATE()'];
    const request = pool.request().input('id', sql.Int, parseInt(id));

    if (body.title !== undefined) {
      setClauses.push('title = @title');
      request.input('title', sql.NVarChar(255), body.title);
    }
    if (body.description !== undefined) {
      setClauses.push('description = @description');
      request.input('description', sql.NVarChar(sql.MAX), body.description);
    }
    if (body.status !== undefined) {
      setClauses.push('status = @status');
      request.input('status', sql.NVarChar(20), body.status);
    }
    if (body.priority !== undefined) {
      setClauses.push('priority = @priority');
      request.input('priority', sql.NVarChar(10), body.priority);
    }

    const result = await request.query<Ticket>(`
      UPDATE tickets
      SET ${setClauses.join(', ')}
      OUTPUT INSERTED.*
      WHERE id = @id
    `);

    if (result.recordset.length === 0) {
      res.status(404).json({ success: false, message: 'Ticket not found' });
      return;
    }

    res.json({ success: true, data: result.recordset[0] });
  } catch (err) {
    next(err);
  }
};

export const deleteTicket = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const pool = await getPool();
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const result = await pool.request().input('id', sql.Int, parseInt(id)).query(`
        DELETE FROM tickets
        OUTPUT DELETED.id
        WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      res.status(404).json({ success: false, message: 'Ticket not found' });
      return;
    }

    res.json({ success: true, message: 'Ticket deleted successfully' });
  } catch (err) {
    next(err);
  }
};
