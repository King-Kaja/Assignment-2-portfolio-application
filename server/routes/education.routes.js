import express from 'express'
import eduCtrl from '../controllers/education.controller.js'
const router = express.Router()
router.route('/api/educations').post(eduCtrl.create)
router.route('/api/educations').get(eduCtrl.list)
router.route('/api/educations').delete(eduCtrl.removeAll)
router.param('educationId', eduCtrl.educationByID)
router.route('/api/educations/:educationId').get(eduCtrl.read)
router.route('/api/educations/:educationId').put(eduCtrl.update)
router.route('/api/educations/:educationId').delete(eduCtrl.remove)
export default router