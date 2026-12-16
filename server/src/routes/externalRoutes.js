import express from 'express';
import { getExternalCareerData } from '../services/externalDataService.js';

const router = express.Router();

router.get('/:careerId', async (req, res, next) => {
  try {
    const data = await getExternalCareerData(req.params.careerId);
    res.json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
