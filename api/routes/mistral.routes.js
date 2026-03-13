import express from 'express';
import { messageToMistral , spellcheckIa , translateText} from '../controllers/mistral.controller.js';
import { isAllowed } from '../middlewares/common.middleware.js';

const router = express.Router();

router.post('/',messageToMistral);
router.post('/spellcheck',isAllowed("admin"),spellcheckIa);
router.post('/translate',isAllowed("admin"),translateText);

export default router;