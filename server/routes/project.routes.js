import express from 'express'
import proCtrl from '../controllers/project.controller.js'
const router = express.Router()
router.route('/api/projects').post(proCtrl.create)
router.route('/api/projects').get(proCtrl.list)
router.route('/api/projects').delete(proCtrl.removeAll)
router.param('projectId', proCtrl.projectByID)
router.route('/api/projects/:projectId').get(proCtrl.read)
router.route('/api/projects/:projectId').put(proCtrl.update)
router.route('/api/projects/:projectId').delete(proCtrl.remove)
export default router