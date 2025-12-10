const mongoose = require('mongoose');
const cities = require('./cities');
const images = require('./images');
const { places, descriptors } = require('./seedHelpers');
const Campground = require('../models/campground');

const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapBoxToken = 'pk.eyJ1IjoicmljYXJkb3Jkb3JpY2EiLCJhIjoiY2xzeXkxdXBnMGpiZTJybzg3azhuNzA3OCJ9.XAgYOYO-ekVT6E2jiyZpTg'
const geocoder = mbxGeocoding({ accessToken: mapBoxToken });

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp');

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
    console.log('Database connected');
});

const sample = array => array[Math.floor(Math.random() * array.length)];


const seedDB = async () => {
    await Campground.deleteMany({});
    for(let i = 0; i < 300; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;

        const camp = new Campground({
            author: '65d4cb0d98af93f9e8e7f41b',
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            images: [images[Math.floor(Math.random() * 4)], images[Math.floor(Math.random() * 4)]],
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio voluptas quibusdam saepe dolorum repellendus tenetur id, dicta, a, iste maiores perspiciatis corrupti sapiente officiis consequuntur at porro. Quo, suscipit odio.',
            price,
            geometry: {
                type: 'Point',
                coordinates: [
                    cities[random1000].longitude,
                    cities[random1000].latitude,
                ]
            }
        });
        await camp.save();
    }
} 

seedDB().then(() => {
    mongoose.connection.close()
});