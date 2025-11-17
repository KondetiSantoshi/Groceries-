import React, { useState } from 'react';
import '../index.css';
import { FaUserCircle } from "react-icons/fa";



const App = () => {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signup, setSignup] = useState({ email: '', password: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);
const [paymentMethod, setPaymentMethod] = useState('');
const [searchTerm, setSearchTerm] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [userData, setUserData] = useState({ name: "", email: "", password: "" });

  const handleRegister = (e) => {
    e.preventDefault();
    if (userData.name && userData.email && userData.password) {
      setIsRegistered(true);
    } else {
      alert("Please fill all fields");
    }
  };

  // If not registered, show Register Page
  if (!isRegistered) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleRegister}
          className="bg-white p-6 rounded shadow-md w-96"
        >
          <h2 className="text-2xl font-semibold mb-4 text-center">Register</h2>
          <input
            type="text"
            placeholder="Name"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={userData.email}
            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
            className="w-full p-2 mb-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
            className="w-full p-2 mb-4 border rounded"
          />
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Register
          </button>
        </form>
      </div>
    );
  }



  const products = [
    { id: 1, name: 'Tomatoes', price: 30, image: 'https://cdn.zeptonow.com/production/ik-seo/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/708792d1-c428-41df-bf83-277e74a5b46d/Tomato-Local.jpeg' },
    { id: 2, name: 'Milk', price: 50, image: 'https://th.bing.com/th/id/R.e048fc37320647fc9d0d41eaa2132684?rik=TmzdK1ki9qyW9w&riu=http%3a%2f%2fcdn.shopify.com%2fs%2ffiles%2f1%2f0586%2f7303%2f7499%2fproducts%2f815V9EawbJL._SL1500.png%3fv%3d1655986659&ehk=BkIuBj%2bownSbhzunoFl%2bRBQWYcd4NMK6HKwShmYf5gQ%3d&risl=&pid=ImgRaw&r=0' },
    { id: 3, name: 'Bread', price: 25, image: 'https://th.bing.com/th/id/OIP.V8iWHOZLTx8ToIHfp14nPQHaF-?w=194&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
    { id: 4, name: 'Onions', price: 35, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/cfba9ff1-4bfb-4d5f-96ca-747c8d066ede.jpeg' },
    { id: 5, name: 'Rice (1kg)', price: 243, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/d7d7226f-637f-428b-b3f3-229865307473.jpeg' },
    { id: 6, name: 'Sugar (1kg)', price: 45, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1500-1500,pr-true,f-auto,q-80/cms/product_variant/4ff7fab5-19ca-4628-8ac8-3280c5d25c02.jpeg' },
    { id: 7, name: 'Salt (1kg)', price: 20, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/c1adad1d-a146-425a-8bd0-17444391e36d.jpeg' },
    { id: 8, name: 'Cooking Oil (1L)', price: 150, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-2400-2400,pr-true,f-auto,q-80/cms/product_variant/7e20208a-5fc9-4ca0-b185-2de397691865.jpg' },
    { id: 9, name: 'Tea Powder (500g)', price: 170, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/3fa5a5bd-fc2a-451e-b561-f962e260c47e.jpeg' },
    { id: 10, name: 'Eggs (6 pcs)', price: 40, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/228e49a4-d8e3-4a36-a12e-d6a619c83bd5.jpeg' },
    { id: 11, name: 'Potatoes', price: 28, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/ea985904-8fcb-492c-b782-a0509df2828b.jpeg' },
    { id: 12, name: 'Bananas (1 dozen)', price: 55, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/c48dceb5-2e2c-43a3-a63f-122a3f99c92a.jpeg' },
    { id: 13, name: 'Apples (1kg)', price: 200, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/5baca99c-8288-4c85-be25-fe7ecf72e2c0.jpeg' },
    { id: 14, name: 'Detergent Powder', price: 85, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/382c3f6f-c79d-46db-ba87-f67fe62cbf1c.jpeg' },
    { id: 15, name: 'Toothpaste', price: 60, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1000-1000,pr-true,f-auto,q-80/cms/product_variant/a60d7a54-b1f1-4462-8668-8b967282c9be.jpeg' },
    { id: 16, name: 'Coriander Leaves', price: 15, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-466-492,pr-true,f-auto,q-80/cms/product_variant/79df9b22-8f72-4327-83ff-7f58a907bffe.jpeg' },
{ id: 17, name: 'Ginger (100g)', price: 25, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/a44b5819-d6a4-4b02-90a3-2efd658fe2d9.jpeg' },
{ id: 18, name: 'Garlic (100g)', price: 30, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/367159d5-1697-4a60-916b-96a71e796f34.jpeg' },
{ id: 19, name: 'Carrots (1kg)', price: 50, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-470-470,pr-true,f-auto,q-80/cms/product_variant/b62bcc84-a906-4b82-9b53-0e7ccf583993.jpeg' },
{ id: 20, name: 'Green Chillies (100g)', price: 20, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-500-500,pr-true,f-auto,q-80/inventory/product/ab853b33-d6c8-44fd-96d7-85679657bfc4-c6c81014-d603-45f1-a5bb-f2b492ddbe0a.jpeg' },
{ id: 21, name: 'Spinach', price: 20, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/18dba98b-dd07-4120-a9cb-eabd24304db5.jpeg' },
{ id: 22, name: 'Atta (5kg)', price: 200, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/fe012e99-e612-4ef9-a3b7-f260f37479f6.jpg' },
{ id: 23, name: 'Besan (1kg)', price: 70, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-2882-2882,pr-true,f-auto,q-80/cms/product_variant/2c9a9287-a8ac-4ca4-91d1-700b409a948d.jpeg' },
{ id: 24, name: 'Coconut Oil (500ml)', price: 300, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/85ada56a-e409-4850-bb10-218d6adf5ec6.jpeg' },
{ id: 25, name: 'Toor Dal (1kg)', price: 130, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/b8b26745-9a95-47de-ae89-08760ffd68e6.jpeg' },
{ id: 26, name: 'Urad Dal (1kg)', price: 100, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1000-1000,pr-true,f-auto,q-80/cms/product_variant/c18f3e1b-bd88-4948-8617-11ece69fa129.jpg' },
{ id: 27, name: 'Chana Dal (1kg)', price: 95, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/13b8f221-4f40-4ef1-a16f-64b5eae71de1.jpeg' },
{ id: 28, name: 'Shampoo (340ml)', price: 400, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-2400-2400,pr-true,f-auto,q-80/cms/product_variant/df20097c-ffe5-49e7-8c0d-352755801675.jpeg' },
{ id: 29, name: 'Handwash(700ml)', price: 75, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/31d5f32f-f911-441c-bb86-e8b8413a33aa.jpeg' },
{ id: 30, name: 'Face Wash', price: 250, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1000-1000,pr-true,f-auto,q-80/cms/product_variant/038efb4c-eb1f-4f3d-a729-d09299520d2b.jpeg' },
{ id: 31, name: 'Yogurt (500g)', price: 45, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1600-1600,pr-true,f-auto,q-80/cms/product_variant/16cbf1a8-d592-410d-b74d-efe6c021d001.jpeg' },
{ id: 32, name: 'Cheese (200g)', price: 90, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/458eaddf-af1d-4255-aa6f-10ca177f2331.jpeg' },
{ id: 33, name: 'Orange Juice (1L)', price: 90, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1500-1500,pr-true,f-auto,q-80/cms/product_variant/5ad56257-a49e-446d-a0d3-6760c4252dfd.jpg' },
{ id: 34, name: 'Mangoes (1kg)', price: 120, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/9bccd791-72fc-4fce-afb5-0237d393d247.jpeg' },
{ id: 35, name: 'Peanuts (500g)', price: 80, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-2151-2187,pr-true,f-auto,q-80/cms/product_variant/a5630cb8-7f96-47f0-94a4-5814481798d1.jpeg' },
{ id: 36, name: 'Ketchup', price: 40, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-2400-2400,pr-true,f-auto,q-80/cms/product_variant/fe796cd7-0136-4e95-80d3-91b8c3569afc.jpeg' },
{ id: 37, name: 'Mayonnaise', price: 55, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/639e8d4e-8c8c-4395-b66d-633cbe275784.jpeg' },
{ id: 38, name: 'Ice Cream (500ml)', price: 300, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-4167-4167,pr-true,f-auto,q-80/cms/product_variant/70a5efad-6d8e-4a43-9673-d5295c237413.jpg' },
{ id: 39, name: 'Papaya (1kg)', price: 65, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/c7ceaeeb-2187-4a6f-8346-d68d15bb0ac4.jpeg' },
{ id: 40, name: 'Toilet Paper (4 rolls)', price: 85, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-980-980,pr-true,f-auto,q-80/cms/product_variant/26f6ffe5-6b30-47b8-b606-c930a782d041.jpg' },
{ id: 41, name: 'Sanitary Napkins', price: 170, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/75ca3bc3-3535-4698-ba38-b1d9b67643e1.jpeg' },
{ id: 42, name: 'Baby Diapers', price: 250, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/8626b860-6c5c-40af-9701-b6b5f8af5682.jpeg' },
{ id: 43, name: 'Cucumber (1kg)', price: 25, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-1500-1089,pr-true,f-auto,q-80/inventory/product/f7c259f5-18f0-4ad6-99f2-deccce998407-tmp/5cc0441a-c39d-4640-a186-b3a30c388627.jpeg' },
{ id: 44, name: 'Mushrooms (200g)', price: 60, image: 'https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/37f202a9-1dd4-4694-9f61-e29338b11e26.jpeg' },
{ id: 45, name: 'Capsicum (500g)', price: 30, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/14e7741b-ed43-443e-b8f7-5131715c8b59.jpeg" },
{ id: 46, name: 'Tshirt', price: 500, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-2000-3001,pr-true,f-auto,q-80/cms/product_variant/e4c421d8-b621-4b1e-ac78-368a88965444.jpg" },
{ id: 47, name: 'lays (50g)', price: 30, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-2400-2400,pr-true,f-auto,q-80/cms/product_variant/ae98dffb-57bc-4e60-86c3-2412a1c4efb6.jpeg" },
{ id: 48, name: 'kurkure (50g)', price: 30, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-2000-2000,pr-true,f-auto,q-80/cms/product_variant/5432af11-164f-4949-9aaa-0cc807574078.jpeg" },
{ id: 49, name: 'kurkure(50g)', price: 30, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-1494-1494,pr-true,f-auto,q-80/cms/product_variant/21257601-2efb-4d41-868e-f4ed8aece934.jpg" },
{ id: 50, name: 'good day Biscuit (50g)', price: 30, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-720-720,pr-true,f-auto,q-80/cms/product_variant/03166653-73d0-45f9-acda-943ef3de485b.jpeg" },
{ id: 51, name: 'Mango Drink (500g)', price: 100, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/74d9bba1-69a6-438b-ad6e-314a7a916e69.jpeg" },
{ id: 52, name: 'Tumsup (500g)', price: 100, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/412eff0b-1777-4813-80b1-d77153f23a96.jpeg" },
{ id: 53, name: 'Curry Leaves (50g)', price: 30, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/03b76391-f166-436f-bfae-93e17283241e.jpeg" },
{ id: 54, name: 'Avocado(100g)', price: 200, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/40c6289e-a476-4d46-8e26-4d6400777eed.jpg" },
{ id: 55, name: 'paineapple (500g)', price: 80, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-3000-3000,pr-true,f-auto,q-80/cms/product_variant/744ea14d-7cdc-4267-8b63-3c5c539978f9.jpeg" },
{ id: 56, name: 'Dairy Milk', price: 100, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-1100-1100,pr-true,f-auto,q-80/cms/product_variant/ad60a911-622b-40cd-ac54-4e73ca31f551.jpeg" },
{ id: 57, name: 'Dark Fantasy', price: 40, image: 	"https://cdn.zeptonow.com/production/ik-seo/tr:w-1000,ar-1000-1000,pr-true,f-auto,q-80/cms/product_variant/a7226d74-39a7-42ad-b670-b8b8299c7af0/Sunfeast-Dark-Fantasy-Choco-Centre-Fills-Preservative-free.jpeg" },
{ id: 58, name: 'Ice Cream(700ml)', price: 250, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-1200-1200,pr-true,f-auto,q-80/cms/product_variant/fdde0633-c33b-4489-9d7c-7ac99d615104.jpeg" },
{ id: 59, name: 'Bluetooth earbuds', price: 1499, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-1500-1500,pr-true,f-auto,q-80/cms/product_variant/297827c4-3f27-442f-990d-1247cf6e392f.jpg" },
{ id: 60, name: 'Muskmelon (500g)', price: 100, image: 	"https://cdn.zeptonow.com/production/tr:w-1280,ar-2924-3000,pr-true,f-auto,q-80/cms/product_variant/f06c65ab-a604-4c50-92f0-795bd4aca155.jpeg" },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item, index) => index !== id));
    const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  };

  return (
    
    <div className="font-sans min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <nav className="bg-gray-600 text-white p-1 flex justify-between items-center">  
        <div className="text-2xl font-bold flex items-center space-x-2">
  <span>🛒</span>
  <span>GroceryExpress</span>
</div>
        <div className="space-x-4 text-sm md:text-base">
          <button onClick={() => setPage('home')} className="hover:underline">Home</button>
          <button onClick={() => setPage('products')} className="hover:underline">Products</button>
          <button onClick={() => setPage('cart')} className="hover:underline">Cart ({cart.length})</button>
          <button onClick={() => setPage('login')} className="hover:underline">Login</button>
          <button onClick={() => setPage('signup')} className="hover:underline">Signup</button>
           <button
  onClick={() => setPage('Profile')}
  className="text-3xl px-1 py-1 text-bule-700 hover:text-blue-600"
  title="Profile"
>
  <FaUserCircle />
</button>
        </div>
      </nav>

      {/* Page Content */}
      <div className="p-6 flex-grow">
        {/* Home Page */}
        {page === 'home' && (
  <div className="text-center">
    {/* Hero Section */}
    <div
      className="bg-cover bg-center rounded-lg shadow mb-6 p-12 text-black"
      style={{
        backgroundImage: "url('https://source.unsplash.com/1200x400/?grocery,shopping')",
      }}
    >
      <h2 className="text-4xl font-bold mb-3">Fresh Groceries, Delivered Fast!</h2>
      <p className="text-lg mb-5">Shop from a wide variety of fresh and packaged items at great prices.</p>
      <button
        onClick={() => setPage('products')}
        className="bg-bule text-black-700 font-semibold px-6 py-2 rounded shadow hover:bg-blue-500"
      >
        Shop Now
      </button>
      
           {/* Why Choose Us */}
          <section className="max-w-6xl mx-auto px-4 py-12">
            <h3 className="text-2xl font-semibold text-center mb-8">Why Choose GroceryExpress?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Fast Delivery", desc: "Groceries delivered in 15 mins!" },
                { title: "Fresh Quality", desc: "Only the best quality products" },
                { title: "24/7 Support", desc: "We're here whenever you need us" },
              ].map((item, idx) => (
                <div key={idx} className="bg-white shadow p-6 rounded text-center">
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
           {/* Deals of the Day */}
<section className="bg-yellow-100 py-10">
  <h3 className="text-2xl font-semibold text-center mb-6">🔥 Deals of the Day</h3>

  <div className="flex justify-center gap-6 flex-wrap px-4">
    {[
      { name: "Mangoes", img: "https://th.bing.com/th/id/OIP.qz-ylPgZheH6X572RayqrgHaE8?w=270&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7" },
      { name: "Milk", img: "https://th.bing.com/th/id/OIP.6SFeDzCEPRxwypRDdwQwBwHaHa?w=173&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
      { name: "Potatoes", img: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Patates.jpg" },
      { name: "Biscuits", img: "https://ts1.mm.bing.net/th?id=OIP.W0q30Umtt14uzyVGy1wJ0AHaHa&pid=15.1"}
    ].map(function (deal, i) {
      return (
        <div key={i} className="bg-white p-4 rounded shadow w-52 text-center">
          <img
  src={deal.img}
  alt={deal.name}
  className="mx-auto mb-2 w-32 h-32 object-cover"
/>

          <p>{deal.name}</p>
          <p className="text-green-600 font-bold">₹{Math.floor(Math.random() * 100 + 20)}</p>
          <button className="bg-green-600 text-white px-4 py-1 rounded mt-2 text-sm">
            Add to Cart
          </button>
        </div>
      );
    })}
  </div>
</section>

           {/* Popular Categories */}
<section className="max-w-6xl mx-auto px-4 py-12">
  <h3 className="text-2xl font-semibold mb-6 text-center">Popular Categories</h3>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
    {[
      { name: "Fruits", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJaB4CfdpehM4mzx6avwe6dBvgAl1QnuQkxA&s" },
      { name: "Vegetables", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToW66yWo2kYDYpDmx54WVC4n7h7CwNGaXIbg&s" },
      { name: "Dairy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfBrkDq6QDYjpSzeQDAFtV5ziAo3DNtvtWFQ&s" },
      { name: "Snacks", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb4_fhHaPtl2LZSvFQZCBUGLkw-RA8mZ5YIQ&s" }
    ].map(function (category, index) {
      return (
        <div key={index} className="bg-white p-4 shadow rounded text-center">
          <img
  src={category.img}
  alt={category.name}
  className="mx-auto mb-2 w-38 h-38 object-contain"
/>

          <p className="font-semibold">{category.name}</p>
        </div>
      );
    })}
  </div>
</section>

          {/* Customer Reviews */}
          <section className="bg-gray-100 py-10">
            <h3 className="text-2xl font-semibold text-center mb-8">What Customers Say</h3>
            <div className="flex justify-center flex-wrap gap-6 px-4">
              {["Ravi", "Meena", "Arjun"].map((name, idx) => (
                <div key={idx} className="bg-white p-4 shadow w-64 rounded text-center">
                  <p className="italic mb-2">"Great quality and super quick delivery!"</p>
                  <p className="font-semibold">- {name}</p>
                </div>
              ))}
            </div>
          </section>
    </div>

    {/* Benefits Section */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded shadow text-green-700 font-semibold">
        🥬 Fresh & Quality Products
      </div>
      <div className="bg-white p-4 rounded shadow text-green-700 font-semibold">
        🚚 Fast & Free Delivery
      </div>
      <div className="bg-white p-4 rounded shadow text-green-700 font-semibold">
        💳 Secure Online Payments
      </div>
    </div>
  </div>
)}


        {/* Products Page */}
      {page === 'products' && (
  <div>
    <h2 className="text-2xl font-semibold mb-4">Our Products</h2>

    {/* 🔍 Search Input */}
   <input
  type="text"
  placeholder="Search for products..."
  className="border px-4 py-2 w-[1000px] mb-4 rounded"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
/>


    {/* Filtered Product List */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-4">
  {products
    .filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map((product) => (
      <div
        key={product.id}
        className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition text-center"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[150px] object-contain mb-4 rounded"
        />
        
       {/* Name and Price in a Row */}
<div className="flex justify-between items-center px-2 mt-2">
  <h3 className="font-semibold text-base">{product.name}</h3>
  <p className="text-black-600 font-bold text-lg">₹{product.price}</p>
</div>
     <button
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    ))}
</div>

  </div>
)}

        {/* Cart Page */}
       {page === 'cart' && (
  <div>
    <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>

    {cart.length === 0 && !orderPlaced ? (
      <p className="text-gray-600">Your cart is empty.</p>
    ) : orderPlaced ? (
      <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
        🎉 Your order has been placed successfully!
      </div>
    ) : (
      <>
        <ul className="space-y-3 mb-6">
          {cart.map((item, index) => (
            <li
              key={index}
              className="bg-white p-3 rounded shadow flex justify-between items-center"
            >
              <span>{item.name} - ₹{item.price}</span>
              <button
                className="text-red-500 hover:underline"
                onClick={() => removeFromCart(index)}
                
              >
                
                Remove
                
              </button>
            </li>
          ))}
          
        </ul>

        {/* Payment Method */}
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Select Payment Method</h2>
        {/* Payment Method Options */}
        {[
          { label: '💳 Online (Card/UPI)', value: 'online' },
          { label: '💵 Cash on Delivery', value: 'cod' },
          { label: '📱 Google Pay', value: 'gpay' },
          { label: '📱 PhonePe', value: 'phonepe' },
          { label: '📱 Paytm', value: 'paytm' },
          { label: '🪙 EMI (Installments)', value: 'emi' },
        ].map((method) => (
          <label key={method.value} className="block mb-2 cursor-pointer">
            <input
              type="radio"
              name="payment"
              value={method.value}
              checked={paymentMethod === method.value}
              onChange={() => setPaymentMethod(method.value)}
              className="mr-2"
            />
            {method.label}
          </label>
        ))}
        {/* Show extra form if Online Payment is selected */}
        {paymentMethod === "online" && (
          <div className="mt-4 bg-gray-100 p-4 rounded">
            <h3 className="font-semibold mb-2">Enter Payment Details</h3>
            <input
              type="text"
              placeholder="Card or UPI ID"
              className="w-full p-2 mb-2 border rounded"
            />
            <input
              type="text"
              placeholder="Name on Card"
              className="w-full p-2 mb-2 border rounded"
            />
            <input
              type="text"
              placeholder="Expiry (MM/YY)"
              className="w-full p-2 mb-2 border rounded"
            />
            <input
              type="text"
              placeholder="CVV"
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        <button
          onClick={() => alert(`You selected: ${paymentMethod}`)}
          className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Place Order
        </button>
      </div>
    </div>



        {/* Place Order Button */}
        <button
          onClick={() => {
            setCart([]);
            setOrderPlaced(true);
            setTimeout(() => setOrderPlaced(false), 5000);
          }}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
        >
          Place Order
        </button>
      </>
    )}
    
  
  </div>
)}

        {/* Login Page */}
        {page === 'login' && (
          <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Login</h2>
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-3 p-2 border rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-3 p-2 border rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full">
              Login
            </button>
          </div>
        )}

        {/* Signup Page */}
        {page === 'signup' && (
          <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Signup</h2>
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-3 p-2 border rounded"
              value={signup.email}
              onChange={(e) => setSignup({ ...signup, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-3 p-2 border rounded"
              value={signup.password}
              onChange={(e) => setSignup({ ...signup, password: e.target.value })}
            />
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full">
              Signup
            </button>
            
          </div>
        )}
        
      </div>
      {/* {profile} */}
      {page === 'Profile' && (
  <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-10">
    <h2 className="text-2xl font-bold text-center mb-6">👤 Your Profile</h2>

    <div className="mb-4 border p-4 rounded bg-gray-50">
      <p className="text-gray-700 mb-2">
        <span className="font-semibold">📧 Email:</span> {email || "demo@gmail.com"}
      </p>
      <p className="text-gray-700">
        <span className="font-semibold">🧑 Name:</span> Grocery User
      </p>
    </div>

    <div className="space-y-3">
      <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">
        🔔 Notifications
      </button>
      <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">
        📦 Your Orders
      </button>
      <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">
        ❤️ Your Wishlist
      </button>
      <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">
        💬 Help & Support
      </button>
            <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">🏆 Rewards</button>
      <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">💳 Payment Management</button>
      <button className="w-full text-left px-4 py-2 border rounded hover:bg-gray-700">💸 Refunds</button>
    </div>

    <button
      className="w-full bg-bule-500 text-black py-2 rounded mt-6 hover:bg-red-600"
      onClick={() => {
        alert("Logged out!");
        setEmail("");
        setPage("home");
      }}
    >
      🚪 Logout
    </button>
  </div>
)}

      {/* Footer */}
      <footer className="bg-gray-600 text-white mt-12">
  <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

    {/* Column 1: About */}
    <div>
      <h2 className="text-xl font-bold mb-4">GroceryExpress</h2>
      <p className="text-sm">
        Your one-stop shop for all daily essentials. Fresh, fast, and affordable groceries delivered to your doorstep.
      </p>
    </div>

    {/* Column 2: Useful Links */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Useful Links</h3>
      <ul className="text-sm space-y-2">
        <li><a href="#" className="hover:underline">Home</a></li>
        <li><a href="#" className="hover:underline">Products</a></li>
        <li><a href="#" className="hover:underline">Cart</a></li>
        <li><a href="#" className="hover:underline">Profile</a></li>
        <li><a href="#" className="hover:underline">Rewards</a></li>
        <li><a href="#" className="hover:underline">Refunds</a></li>
      </ul>
    </div>

    {/* Column 3: Support */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Help & Support</h3>
      <ul className="text-sm space-y-2">
        <li><a href="#" className="hover:underline">Contact Us</a></li>
        <li><a href="#" className="hover:underline">Help Center</a></li>
        <li><a href="#" className="hover:underline">Order Tracking</a></li>
        <li><a href="#" className="hover:underline">Payment Options</a></li>
        <li><a href="#" className="hover:underline">FAQs</a></li>
      </ul>
    </div>

    {/* Column 4: Newsletter */}
    <div>
      <h3 className="text-lg font-semibold mb-3">Newsletter</h3>
      <p className="text-sm mb-4">Subscribe for latest offers and updates.</p>
      <input
        type="email"
        placeholder="Enter your email"
        className="px-3 py-2 rounded w-full text-black mb-2"
      />
      <button className="bg-white text-green-700 font-semibold px-4 py-2 rounded hover:bg-gray-200">
        Subscribe
      </button>
      <div className="flex gap-3 mt-4">
        {/* Social Icons */}
        <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" className="w-6 h-6" /></a>
        <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" className="w-6 h-6" /></a>
        <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" className="w-6 h-6" /></a>
      </div>
    </div>
  </div>

  <div className="text-center bg-gray-700 py-4 text-sm">
    © 2025 GroceryExpress. Built by Santhu Kondeti. All rights reserved.
  </div>
</footer>

    </div>
  );
};

export default App;


