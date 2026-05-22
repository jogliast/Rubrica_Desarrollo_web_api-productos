const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Obtener todos los productos
router.get('/', async (req, res) => {
  const productos = await prisma.producto.findMany();
  res.json(productos);
});

// Obtener un producto por ID
router.get('/:id', async (req, res) => {
  const producto = await prisma.producto.findUnique({
    where: { id: parseInt(req.params.id) }
  });
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(producto);
});

// Crear un producto
router.post('/', async (req, res) => {
  const { nombre, precio, stock, categoria, descripcion } = req.body;
  const producto = await prisma.producto.create({
    data: { nombre, precio, stock, categoria, descripcion }
  });
  res.status(201).json(producto);
});

// Actualizar un producto
router.put('/:id', async (req, res) => {
  const { nombre, precio, stock, categoria, descripcion } = req.body;
  const producto = await prisma.producto.update({
    where: { id: parseInt(req.params.id) },
    data: { nombre, precio, stock, categoria, descripcion }
  });
  res.json(producto);
});

// Eliminar un producto
router.delete('/:id', async (req, res) => {
  await prisma.producto.delete({
    where: { id: parseInt(req.params.id) }
  });
  res.json({ mensaje: 'Producto eliminado correctamente' });
});

module.exports = router;