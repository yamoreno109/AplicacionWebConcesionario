import { Router } from "express";
import {clienteController as controller} from '../controllers/cliente.controller.js'
const router = Router()

router.get('/ping', controller.getCliente);

export default router;