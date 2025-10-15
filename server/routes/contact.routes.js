import express from 'express'
import conCtrl from '../controllers/contact.controller.js'
const router = express.Router()
router.route('/api/contacts').post(conCtrl.create)
router.route('/api/contacts').get(conCtrl.list)
router.route('/api/contacts').delete(conCtrl.removeAll)
router.param('contactId', conCtrl.contactByID)
router.route('/api/contacts/:contactId').get(conCtrl.read)
router.route('/api/contacts/:contactId').put(conCtrl.update)
router.route('/api/contacts/:contactId').delete(conCtrl.remove)
export default router