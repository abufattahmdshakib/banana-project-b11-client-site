import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaPhone, } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="bg-green-800 text-white py-10 px-6 mt-12">
            <Link to="/" className="text-4xl mb-12 flex justify-center font-bold">🌱 Banana Plant</Link>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Branding */}
                <div className="text-white">
                    <h1 className="text-xl font-semibold mb-3">Contact info</h1>  
                    <h1>Address: Banani, Dhaka, Bangladesh</h1>
                    <h2 className="flex items-center gap-3"><MdEmail  size={18}/> support@bananaapp.com</h2>
                    <h1 className="flex items-center gap-3"><FaPhone size={16}/> +880 1234-56789</h1>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-2xl font-semibold mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><a href="https://policies.google.com/terms?hl=en-US" target="_blank" className="hover:text-white font-medium">Terms of Service</a></li>
                        <li><a href="https://policies.google.com/privacy?hl=en-US" target="_blank" className="hover:text-white font-medium">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-2xl font-semibold mb-3">Follow Us</h3>
                    <div className="flex space-x-4 text-gray-300">
                        <a href="https://en.wikipedia.org/wiki/Facebook" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaFacebook size={24} /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaTwitter size={24} /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white"><FaInstagram size={24} /></a>
                        <a href="https://x.com/YouTube?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor" target="_blank" rel="noopener noreferrer" className="hover:text-white"><IoLogoYoutube size={24} /></a>
                    </div>
                </div>
            </div>

            <div className="text-center text-black text-sm mt-10">
                &copy; {new Date().getFullYear()} Banana. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
