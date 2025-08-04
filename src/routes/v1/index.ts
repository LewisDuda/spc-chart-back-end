import { Router } from 'express';
import chartsConfigRoutes from './chartsConfig.routes';

const router = Router();
router.use('/charts-config', chartsConfigRoutes);

export default router;
