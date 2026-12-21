// Developers:
//1. Inon Davidov
//2. Orel Shabat

import Express from 'express';
import { getReport, newCostItem } from '../controllers/cost_controller.js';

const costRouter = Express.Router();

costRouter.post('/addcost', newCostItem);
costRouter.get('/report', getReport);

export default costRouter;
