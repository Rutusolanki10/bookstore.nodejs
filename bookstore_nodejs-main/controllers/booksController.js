import Books from "../models/Books.js";

export const addBook = async(req,res)=>{
    try{
        const {title,description,image,price,publish_date,author} = req.body;
        await Books.create({
            title,
            description,
            image,
            price,
            publish_date,
            author,
        });
        res.redirect('/manage-books');
    }
    catch(error){
        console.log("Faild to add book.!!",error);
        res.status(500).json({error: error.message});
    }
}

export const addBookForm = async(req,res)=>{
    try{
        res.render('addBook');
    }
    catch(error){
        console.log("Faild to fetch book form", error);
        res.status(500).send('Error loading add book form');
    }
}

export const getAllBooks = async(req,res)=>{
    try{
        const books = await Books.find();
        res.render('books',{books});
    }
    catch(error){
        console.log("Faild to fetch books.!!", error);
        res.status(500).send('Error fetching books');
    }
}




export const addToCart = async (req, res) => {
    try {
        const book = await Books.findById(req.params.id);
        if (!book) return res.status(404).send('Book not found');

        const cart = req.session.cart || { items: [], totalQty: 0, totalPrice: 0 };
        const existing = cart.items.find(item => item.id === book.id);
        if (existing) {
            existing.qty += 1;
            existing.subtotal = (existing.qty * parseFloat(existing.price)).toFixed(2);
        } else {
            cart.items.push({
                id: book.id,
                title: book.title,
                price: book.price,
                qty: 1,
                subtotal: parseFloat(book.price).toFixed(2),
            });
        }

        cart.totalQty = cart.items.reduce((sum, item) => sum + item.qty, 0);
        cart.totalPrice = cart.items.reduce((sum, item) => sum + item.qty * parseFloat(item.price), 0).toFixed(2);

        req.session.cart = cart;
        res.redirect(req.get('referer') || '/');
    } catch (error) {
        console.log('Failed to add book to cart', error);
        res.status(500).send('Error adding to cart');
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const cart = req.session.cart || { items: [], totalQty: 0, totalPrice: 0 };
        cart.items = cart.items.filter(item => item.id !== req.params.id);

        cart.totalQty = cart.items.reduce((sum, item) => sum + item.qty, 0);
        cart.totalPrice = cart.items.reduce((sum, item) => sum + item.qty * parseFloat(item.price), 0).toFixed(2);

        req.session.cart = cart;
        res.redirect('/cart');
    } catch (error) {
        console.log('Failed to remove item from cart', error);
        res.status(500).send('Error removing from cart');
    }
};

export const clearCart = async (req, res) => {
    try {
        req.session.cart = { items: [], totalQty: 0, totalPrice: 0 };
        res.redirect('/cart');
    } catch (error) {
        console.log('Failed to clear cart', error);
        res.status(500).send('Error clearing cart');
    }
};

export const getCart = async (req, res) => {
    try {
        const cart = req.session.cart || { items: [], totalQty: 0, totalPrice: 0 };
        res.render('cart', { cart });
    } catch (error) {
        console.log('Failed to render cart', error);
        res.status(500).send('Error showing cart');
    }
};

export const bookManagement = async(req,res)=>{
    try{
        const userId =  req.cookies.userid;
        if(!userId){
           return res.redirect('/login');
        }
        const books = await Books.find();
        res.render('bookManagement',{books});
    }
    catch(error){
        console.log("Faild to fetch books.!!", error);
        res.status(500).send('Error fetching books');
    }
}

export const editBookForm = async(req,res)=>{
    try{
        const book = await Books.findById(req.params.id);
        res.render('editBook',{book});
    }
    catch(error){
        console.log("Faild to fetch book.!!", error);
        res.status(500).send('Error fetching book');
    }
}

export const editBook = async(req,res)=>{
    try{
        const {title,description,image,price,publish_date,author} = req.body;
        const updatedBook={
            title,
            description,
            image,
            price,
            publish_date,
            author
        };

        await Books.findByIdAndUpdate(req.params.id,updatedBook);
        res.redirect('/manage-books');
    }
    catch(error){
        console.log("Faild to update book.!!", error);
        res.status(500).send('Error updating book');
    }
}

export const deleteBook = async(req,res)=>{
    try{
        await Books.findByIdAndDelete(req.params.id);
        res.redirect('/manage-books');
    }
    catch(error){
        console.log("Faild to delete book.!!", error);
        res.status(500).send('Error deleting book');
    }
}