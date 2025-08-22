// Signup.js
import React, { useState } from 'react';
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/goku-bg-image.jpg';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      // 1. Check if mobile number already exists
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("mobile", "==", mobile));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        toast.error("❌ Mobile number already exists!");
        return;
      }

      // 2. Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // 3. Store user details in Firestore
      await addDoc(usersRef, {
        uid: userCredential.user.uid,
        email,
        mobile,
        createdAt: new Date(),
      });

      toast.success("✅ Account created successfully! 🎉 12% Discount applied.");
      navigate("/");
    } catch (error) {
      toast.error(`❌ ${error.message}`);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden',
      }}
    >
      <Toaster position="top-right" reverseOrder={false} />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-3xl z-0"
        style={{
          background: 'radial-gradient(circle, rgba(255,165,0,0.6), transparent)',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Signup Card */}
      <motion.div
        initial={{ rotateY: 15, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-[0_0_30px_rgba(255,140,0,0.6)] border border-orange-300 w-[350px]"
      >
        <h2 className="text-2xl font-bold text-white text-center drop-shadow-md mb-6">
          Create Account
        </h2>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 rounded-lg border border-orange-300 bg-white/20 text-white placeholder-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 rounded-lg border border-orange-300 bg-white/20 text-white placeholder-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />
        <input
          type="text"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Mobile Number"
          className="w-full mb-6 px-4 py-2 rounded-lg border border-orange-300 bg-white/20 text-white placeholder-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />

        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,165,0,0.8)' }}
          onClick={handleSignup}
          className="w-full py-2 font-bold rounded-lg text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-lg mb-4"
        >
          Create Account
        </motion.button>

        <p
          onClick={() => navigate("/")}
          className="text-sm text-center text-orange-300 cursor-pointer hover:underline"
        >
          Already have an account? Login
        </p>
      </motion.div>
    </div>
  );
}

export default Signup;
