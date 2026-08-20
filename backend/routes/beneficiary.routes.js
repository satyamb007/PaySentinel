import { Router } from 'express';
import { getBeneficiaries, trustBeneficiary } from '../controllers/beneficiary.controller.js';

const router = Router();

router.get('/',       getBeneficiaries);
router.post('/trust', trustBeneficiary);

export default router;
