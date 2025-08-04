import express from 'express';
import * as chartsController from '@controllers/chartsConfig.controllers';

const router = express.Router();

router.get('/', chartsController.getAllChartsConfig);
router.get('/query', chartsController.getChartConfigByQuery);
router.get('/all-tools', chartsController.getAllTools);
router.get('/all-charts-by-tool/:toolName', chartsController.getAllChartsByTool);
router.post('/', chartsController.insertChartConfig);
router.delete('/:id', chartsController.deleteChartConfig);
router.put('/:id', chartsController.updateChartConfig);

export default router;
