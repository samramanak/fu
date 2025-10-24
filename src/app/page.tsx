// app/page.tsx
"use client";
import { motion } from "framer-motion";

export default function ArtFusion() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-black text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center relative overflow-hidden">
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source src="/art.mp4" type="video/mp4" />
        </video>
        <div className="z-10">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl font-bold mb-4"
          >
            ArtFusion
          </motion.h1>
          <p className="text-lg text-gray-200">
            Where imagination meets creation ✨
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 text-center bg-black/60 backdrop-blur-md">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-semibold mb-6"
        >
          About the Artist
        </motion.h2>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg">
          Welcome to <span className="text-purple-400 font-semibold">ArtFusion</span>, 
          a journey into colors, emotions, and imagination. I’m a digital artist who loves
          blending modern design with surreal creativity to express stories that touch hearts.
        </p>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-6 bg-gradient-to-t from-gray-950 to-purple-900">
        <h2 className="text-4xl font-semibold text-center mb-10">Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {["a.jpg", "a1.jpg", "a2.jpg", "a3.jpg", "a4.jpg", "a5.jpg"].map(
            (img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="relative rounded-xl overflow-hidden shadow-lg group"
              >
                <img
                  src={`/${img}`}
                  alt="Artwork"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                  <p className="text-white font-medium">Artwork #{i + 1}</p>
                </div>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-black/70 text-center">
        <h2 className="text-4xl font-semibold mb-6">Contact</h2>
        <p className="text-gray-300 mb-4">Let’s collaborate or just say hello 👋</p>
        <div className="flex justify-center gap-6">
          <a
            href="mailto:artist@artfusion.com"
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full text-white font-medium transition"
          >
            Email Me
          </a>
          <a
            href="#"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-800 rounded-full text-white font-medium transition"
          >
            Instagram
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 bg-black/80 text-sm">
        © 2025 ArtFusion | Designed by <span className="text-purple-400">Your Name</span>
      </footer>
    </main>
  );
}
