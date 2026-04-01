import mongoose from "mongoose";
import dotenv from "dotenv";
import Books from "./models/Books.js";

dotenv.config();

const sampleBooks = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A novel set in the Jazz Age on Long Island, near New York City, it provides a critical social history of Prohibition-era America.",
        price: "499",
        image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1490528560i/4671.jpg",
        publish_date: "1925-04-10"
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        description: "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.",
        price: "350",
        image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg",
        publish_date: "1960-07-11"
    },
    {
        title: "1984",
        author: "George Orwell",
        description: "A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism and mass surveillance.",
        price: "299",
        image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1532714506i/40961427.jpg",
        publish_date: "1949-06-08"
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        description: "A children's fantasy novel about the adventures of Bilbo Baggins as he attempts to win a share of the treasure guarded by Smaug.",
        price: "599",
        image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1546071216i/5907.jpg",
        publish_date: "1937-09-21"
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        description: "An easy and proven way to build good habits and break bad ones. Learn the science of small changes.",
        price: "450",
        image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1655988385i/40121378.jpg",
        publish_date: "2018-10-16"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");
        
        await Books.deleteMany({}); // Clear existing books
        console.log("Cleared existing books.");
        
        await Books.insertMany(sampleBooks);
        console.log("Sample books added successfully!");
        
        process.exit();
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDB();
