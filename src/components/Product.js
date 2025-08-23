import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

function Product() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(simulatedProducts);
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.title} added to cart!`, {
      style: {
        background: '#FFB000',
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '8px',
      },
      iconTheme: {
        primary: '#000',
        secondary: '#FFF',
      },
    });
  };

  // Simulated product data
  const simulatedProducts = [
    { id: '1', title: 'Super Saiyan Goku Statue', price: 150, img: '/st-1.jpg', video: '/s2.mp4' },
    { id: '2', title: 'Ultra Instinct Goku Statue', price: 180, img: '/st-7.jpg', video: null },
    { id: '3', title: 'Kid Goku Statue', price: 120, img: null, video: '/s1.mp4' },
    { id: '4', title: 'Goku Black Statue', price: 200, img: '/st-4.jpg', video: null },
    { id: '5', title: 'Super Saiyan Vegeta Statue', price: 160, img: '/st-1.jpg', video: '/s3.mp4' },
    { id: '6', title: 'Gohan SSJ2 Statue', price: 170, img: null, video: '/s4.mp4' },
    { id: '7', title: 'Goku Action Toy', price: 150, img: '/ty-5.jpg', video: null },
    { id: '8', title: 'Saiyan Battle Set', price: 175, img: null, video: '/t1.mp4' },
    { id: '9', title: 'Goku Plush Toy', price: 145, img: '/ty-2.jpg', video: '/t2.mp4' },
    { id: '10', title: 'Dragon Ball Toy Set', price: 900, img: '/ty-4.jpg', video: null },
    { id: '11', title: 'Piccolo Action Toy', price: 515, img: null, video: '/t2.mp4' },
    { id: '12', title: 'Frieza Toy', price: 658, img: '/ty-5.jpg', video: '/s4.mp4' },
    { id: '13', title: 'Goku Bedsheet Set', price: 400, img: '/by-2.jpg', video: null },
    { id: '14', title: 'Super Saiyan Bedsheet', price: 459, img: null, video: 'https://v1.pinimg.com/videos/mc/expMp4/4c/4f/8c/4c4f8caff0e4d8723ffe4c8a8ac047c1_t1.mp4' },
    { id: '15', title: 'Dragon Ball Z Sheet', price: 356, img: '/by-5.jpg', video: 'https://v1.pinimg.com/videos/mc/expMp4/b5/5c/b9/b55cb909db9cbff14c481d894c1daaeb_t1.mp4' },
    { id: '16', title: 'Goku Ultra Bedsheet', price: 509, img: null, video: 'https://v1.pinimg.com/videos/mc/expMp4/30/be/36/30be363dd2497550c058f557130bee5c_t1.mp4' },
    { id: '17', title: 'Vegeta Bedsheet Set', price: 420, img: '/by-1.jpg', video: null },
    { id: '18', title: 'Piccolo Sheet', price: 380, img: null, video: 'https://v1.pinimg.com/videos/mc/expMp4/2a/c2/2f/2ac22fb6b778c226a9bb131eabd500dc_t1.mp4' },
    { id: '19', title: 'Goku Keychain', price: 106, img: '/ky-4.jpg', video: null },
    { id: '20', title: 'Saiyan Keychain', price: 122, img: null, video: '/ky2.mp4' },
    { id: '21', title: 'Dragon Ball Keychain', price: 111, img: '/ky-5.jpg', video: null },
    { id: '22', title: 'Ultra Instinct Keychain', price: 150, img: null, video: '/ky4.mp4' },
    { id: '23', title: 'Vegeta Keychain', price: 132, img: '/ky-3.jpg', video: '/ky3.mp4' },
    { id: '24', title: 'Gohan Keychain', price: 148, img: null, video: '/ky6.mp4' },
    { id: '25', title: 'Dragon Ball Z T-shirt 1', price: 200, img: null, video: '/mv3.mp4' },
    { id: '26', title: 'Dragon Ball Super Hoddie', price: 250, img:'https://i.pinimg.com/736x/2b/6f/f3/2b6ff3e613e158b83b8ed523419d26cd.jpg', video: null },
    { id: '27', title: 'Goku vs Frieza T-shirt', price: 220, img: 'https://i.pinimg.com/736x/5b/05/f7/5b05f77aa5760779977629d7568e2048.jpg', video: null },
    { id: '28', title: 'Battle of Gods T-shirt', price: 230, img:'https://i.pinimg.com/736x/1a/05/7a/1a057a0ef6b768269a06f0c9e98445b5.jpg', video: null },
    { id: '29', title: 'Dragon OverSize(M,L,XL,XXl)', price: 240, img: null, video: '/mv5.mp4' },
    { id: '30', title: 'Broly Inspo Hoddie', price: 26, img:'https://i.pinimg.com/736x/bc/23/ad/bc23ad910963cc41313efe97c16f740c.jpg', video: null },
  ];

  return (
    <div className="bg-[#0e0f12] text-white min-h-screen">
      {/* Header Section */}
      <section className="py-12">
        <h2 className="text-4xl font-black text-center text-yellow-300 mb-10 flex items-center justify-center gap-3">
          Our Products
          <svg viewBox="0 0 60 60" className="w-6 text-yellow-400" fill="currentColor">
            <path d="M30 0l4.2 15 12.8-9.2-7.5 14.1 15.5 1.8-15 4.5 10.9 10L35 33.2 30 48 25 33.2 8.1 36.2l11-10-15-4.5 15.5-1.8L12.9 5.8 25.8 15 30 0z"/>
          </svg>
        </h2>
      </section>

      {/* Statues Section */}
      <section className="py-12 bg-gradient-to-b from-[#FF8C00] to-[#FFB000]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-black text-white/90 mb-8 flex items-center gap-3">
            Statues
            <svg viewBox="0 0 120 40" className="w-8 text-white/80" fill="currentColor">
              <path d="M0 25 L25 25 L35 5 L55 35 L70 10 L85 30 L100 15 L120 15 L120 40 L0 40 Z" />
            </svg>
          </h3>
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {products.filter(p => ['1', '2', '3', '4', '5', '6'].includes(p.id)).map(product => (
              <motion.li
                key={product.id}
                className="relative bg-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform-gpu overflow-hidden"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              >
                <div className="relative h-64">
                  {product.video ? (
                    <video
                      src={product.video}
                      autoPlay
                      loop
                      muted
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : product.img ? (
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl"></div>
                </div>
                <h3 className="text-xl font-bold mt-4 text-yellow-300">{product.title}</h3>
                <p className="text-gray-300">${product.price}</p>
                <Link to={`/product/${product.id}`} className="text-orange-400 hover:text-yellow-300 font-semibold mt-2 inline-block">View Details</Link>
                <motion.button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500 relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="relative z-10">Add to Cart</span>
                  <style>{`
                    .fire-glow {
                      position: absolute;
                      top: 50%;
                      left: 50%;
                      width: 0;
                      height: 0;
                      background: radial-gradient(circle, rgba(255, 165, 0, 0.8) 0%, rgba(255, 215, 0, 0) 70%);
                      transform: translate(-50%, -50%);
                      animation: fireGlow 1.5s infinite alternate;
                    }
                    @keyframes fireGlow {
                      0% { width: 0; height: 0; opacity: 0.6; }
                      100% { width: 200%; height: 200%; opacity: 0; }
                    }
                  `}</style>
                  <div className="fire-glow"></div>
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Toys Section */}
      <section className="py-12 bg-gradient-to-b from-[#FFB000] to-[#FF8C00]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-black text-white/90 mb-8 flex items-center gap-3">
            Toys
            <svg viewBox="0 0 60 60" className="w-6 text-white/80" fill="currentColor">
              <path d="M30 0l4.2 15 12.8-9.2-7.5 14.1 15.5 1.8-15 4.5 10.9 10L35 33.2 30 48 25 33.2 8.1 36.2l11-10-15-4.5 15.5-1.8L12.9 5.8 25.8 15 30 0z"/>
            </svg>
          </h3>
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {products.filter(p => ['7', '8', '9', '10', '11', '12'].includes(p.id)).map(product => (
              <motion.li
                key={product.id}
                className="relative bg-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform-gpu overflow-hidden"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              >
                <div className="relative h-64">
                  {product.video ? (
                    <video
                      src={product.video}
                      autoPlay
                      loop
                      muted
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : product.img ? (
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl"></div>
                </div>
                <h3 className="text-xl font-bold mt-4 text-yellow-300">{product.title}</h3>
                <p className="text-gray-300">${product.price}</p>
                <Link to={`/product/${product.id}`} className="text-orange-400 hover:text-yellow-300 font-semibold mt-2 inline-block">View Details</Link>
                <motion.button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500 relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="relative z-10">Add to Cart</span>
                  <style>{`
                    .fire-glow {
                      position: absolute;
                      top: 50%;
                      left: 50%;
                      width: 0;
                      height: 0;
                      background: radial-gradient(circle, rgba(255, 165, 0, 0.8) 0%, rgba(255, 215, 0, 0) 70%);
                      transform: translate(-50%, -50%);
                      animation: fireGlow 1.5s infinite alternate;
                    }
                    @keyframes fireGlow {
                      0% { width: 0; height: 0; opacity: 0.6; }
                      100% { width: 200%; height: 200%; opacity: 0; }
                    }
                  `}</style>
                  <div className="fire-glow"></div>
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Bedsheets Section */}
      <section className="py-12 bg-gradient-to-b from-[#FF8C00] to-[#FFB000]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-black text-white/90 mb-8 flex items-center gap-3">
            Bedsheets
            <svg viewBox="0 0 120 40" className="w-8 text-white/80" fill="currentColor">
              <path d="M0 25 L25 25 L35 5 L55 35 L70 10 L85 30 L100 15 L120 15 L120 40 L0 40 Z" />
            </svg>
          </h3>
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {products.filter(p => ['13', '14', '15', '16', '17', '18'].includes(p.id)).map(product => (
              <motion.li
                key={product.id}
                className="relative bg-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform-gpu overflow-hidden"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              >
                <div className="relative h-64">
                  {product.video ? (
                    <video
                      src={product.video}
                      autoPlay
                      loop
                      muted
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : product.img ? (
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl"></div>
                </div>
                <h3 className="text-xl font-bold mt-4 text-yellow-300">{product.title}</h3>
                <p className="text-gray-300">${product.price}</p>
                <Link to={`/product/${product.id}`} className="text-orange-400 hover:text-yellow-300 font-semibold mt-2 inline-block">View Details</Link>
                <motion.button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500 relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="relative z-10">Add to Cart</span>
                  <style>{`
                    .fire-glow {
                      position: absolute;
                      top: 50%;
                      left: 50%;
                      width: 0;
                      height: 0;
                      background: radial-gradient(circle, rgba(255, 165, 0, 0.8) 0%, rgba(255, 215, 0, 0) 70%);
                      transform: translate(-50%, -50%);
                      animation: fireGlow 1.5s infinite alternate;
                    }
                    @keyframes fireGlow {
                      0% { width: 0; height: 0; opacity: 0.6; }
                      100% { width: 200%; height: 200%; opacity: 0; }
                    }
                  `}</style>
                  <div className="fire-glow"></div>
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Keychains Section */}
      <section className="py-12 bg-gradient-to-b from-[#FFB000] to-[#FF8C00]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-black text-white/90 mb-8 flex items-center gap-3">
            Keychains
            <svg viewBox="0 0 60 60" className="w-6 text-white/80" fill="currentColor">
              <path d="M30 0l4.2 15 12.8-9.2-7.5 14.1 15.5 1.8-15 4.5 10.9 10L35 33.2 30 48 25 33.2 8.1 36.2l11-10-15-4.5 15.5-1.8L12.9 5.8 25.8 15 30 0z"/>
            </svg>
          </h3>
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {products.filter(p => ['19', '20', '21', '22', '23', '24'].includes(p.id)).map(product => (
              <motion.li
                key={product.id}
                className="relative bg-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform-gpu overflow-hidden"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              >
                <div className="relative h-64">
                  {product.video ? (
                    <video
                      src={product.video}
                      autoPlay
                      loop
                      muted
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : product.img ? (
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl"></div>
                </div>
                <h3 className="text-xl font-bold mt-4 text-yellow-300">{product.title}</h3>
                <p className="text-gray-300">${product.price}</p>
                <Link to={`/product/${product.id}`} className="text-orange-400 hover:text-yellow-300 font-semibold mt-2 inline-block">View Details</Link>
                <motion.button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500 relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="relative z-10">Add to Cart</span>
                  <style>{`
                    .fire-glow {
                      position: absolute;
                      top: 50%;
                      left: 50%;
                      width: 0;
                      height: 0;
                      background: radial-gradient(circle, rgba(255, 165, 0, 0.8) 0%, rgba(255, 215, 0, 0) 70%);
                      transform: translate(-50%, -50%);
                      animation: fireGlow 1.5s infinite alternate;
                    }
                    @keyframes fireGlow {
                      0% { width: 0; height: 0; opacity: 0.6; }
                      100% { width: 200%; height: 200%; opacity: 0; }
                    }
                  `}</style>
                  <div className="fire-glow"></div>
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Clothes Section */}
      <section className="py-12 bg-gradient-to-b from-[#FF8C00] to-[#FFB000]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-black text-white/90 mb-8 flex items-center gap-3">
            Garments
            <svg viewBox="0 0 120 40" className="w-8 text-white/80" fill="currentColor">
              <path d="M0 25 L25 25 L35 5 L55 35 L70 10 L85 30 L100 15 L120 15 L120 40 L0 40 Z" />
            </svg>
          </h3>
          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {products.filter(p => ['25', '26', '27', '28', '29', '30'].includes(p.id)).map(product => (
              <motion.li
                key={product.id}
                className="relative bg-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)] transform-gpu overflow-hidden"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              >
                <div className="relative h-64">
                  {product.video ? (
                    <video
                      src={product.video}
                      autoPlay
                      loop
                      muted
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : product.img ? (
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-xl"></div>
                </div>
                <h3 className="text-xl font-bold mt-4 text-yellow-300">{product.title}</h3>
                <p className="text-gray-300">${product.price}</p>
                <Link to={`/product/${product.id}`} className="text-orange-400 hover:text-yellow-300 font-semibold mt-2 inline-block">View Details</Link>
                <motion.button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 w-full py-2 rounded-xl font-extrabold text-black bg-gradient-to-r from-yellow-400 to-orange-500 relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="relative z-10">Add to Cart</span>
                  <style>{`
                    .fire-glow {
                      position: absolute;
                      top: 50%;
                      left: 50%;
                      width: 0;
                      height: 0;
                      background: radial-gradient(circle, rgba(255, 165, 0, 0.8) 0%, rgba(255, 215, 0, 0) 70%);
                      transform: translate(-50%, -50%);
                      animation: fireGlow 1.5s infinite alternate;
                    }
                    @keyframes fireGlow {
                      0% { width: 0; height: 0; opacity: 0.6; }
                      100% { width: 200%; height: 200%; opacity: 0; }
                    }
                  `}</style>
                  <div className="fire-glow"></div>
                </motion.button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Footer Placeholder */}
      <footer className="py-8 bg-black text-white/70 text-center">
        <p>© 2025 VXSTUDIO. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Product;
