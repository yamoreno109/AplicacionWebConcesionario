import { Router } from "express";
import {clienteController as controller} from '../controllers/cliente.login.controller.js'
const router = Router()

router.post('/Login', controller.getLogin);

export default router;