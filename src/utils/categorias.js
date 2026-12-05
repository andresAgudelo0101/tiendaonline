export const crearSlugCategoria = (categoria = '') =>
  categoria.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export const crearNombreCategoria = (categoria = '') =>
  categoria
    .trim()
    .toLowerCase()
    .replace(/(^|\s)\p{L}/gu, (letra) => letra.toUpperCase())

