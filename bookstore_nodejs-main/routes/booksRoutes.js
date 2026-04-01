import express from 'express'
import { addBook, addBookForm, addToCart, removeFromCart, clearCart, getCart, bookManagement, deleteBook, editBook, editBookForm } from '../controllers/booksController.js';

const router = express.Router();

router.get('/', (req, res) => res.redirect('/manage-books'));
router.get('/manage-books',bookManagement);
router.get('/cart', getCart);
router.post('/cart/add/:id', addToCart);
router.post('/cart/remove/:id', removeFromCart);
router.post('/cart/clear', clearCart);

router.post('/add',addBook);
router.get('/add',addBookForm);

router.get('/edit/:id',editBookForm);
router.post('/edit/:id',editBook);

router.get('/delete/:id',deleteBook);


router.get('/about', (req, res) => res.render('about'));
router.get('/services', (req, res) => res.render('services'));
router.get('/contact', (req, res) => res.render('contact'));

export default router;