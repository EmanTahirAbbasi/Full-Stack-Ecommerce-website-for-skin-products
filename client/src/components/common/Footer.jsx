import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 py-10 px-4 sm:px-8 lg:px-16 mt-20 border-t border-gray-200">
            <div className="max-w-7xl mx-auto mb-12">
                <div className="flex overflow-x-auto snap-x snap-mandatory space-x-6 pb-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:space-x-0 sm:gap-8 scrollbar-hide">
                    <div className="flex-shrink-0 w-64 snap-start flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm sm:w-auto sm:flex-shrink sm:bg-transparent sm:rounded-none sm:shadow-none transition duration-300 hover:shadow-md">
                        <div className="flex items-center gap-3 mb-3">
                            <img src="/Images/shopping-cart.png" alt="Shipping Icon" className="h-6 w-6 text-indigo-600" />
                            <span className="text-gray-900 font-bold tracking-wider whitespace-nowrap">FREE SHIPPING</span>
                        </div>
                        <p className="text-sm text-gray-500 max-w-xs">On all orders above Rs. 1999</p>
                    </div>

                    <div className="flex-shrink-0 w-64 snap-start flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm sm:w-auto sm:flex-shrink sm:bg-transparent sm:rounded-none sm:shadow-none transition duration-300 hover:shadow-md">
                        <div className="flex items-center gap-3 mb-3">
                            <img src="/Images/support.png" alt="Customer Support Icon" className="h-6 w-6 text-indigo-600" />
                            <span className="text-gray-900 font-bold tracking-wider whitespace-nowrap">CUSTOMER SUPPORT</span>
                        </div>
                        <p className="text-sm text-gray-500 max-w-xs">10 am to 6 pm | Monday to Saturday</p>
                    </div>

                    <div className="flex-shrink-0 w-64 snap-start flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm sm:w-auto sm:flex-shrink sm:bg-transparent sm:rounded-none sm:shadow-none transition duration-300 hover:shadow-md">
                        <div className="flex items-center gap-3 mb-3">
                            <img src="/Images/directions.png" alt="Return Icon" className="h-6 w-6 text-indigo-600" />
                            <span className="text-gray-900 font-bold tracking-wider whitespace-nowrap">05 DAYS RETURN</span>
                        </div>
                        <p className="text-sm text-gray-500 max-w-xs">Simply return your order within 05 days for an exchange</p>
                    </div>

                    <div className="flex-shrink-0 w-64 snap-start flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm sm:w-auto sm:flex-shrink sm:bg-transparent sm:rounded-none sm:shadow-none transition duration-300 hover:shadow-md">
                        <div className="flex items-center gap-3 mb-3">
                            <img src="/Images/money.png" alt="Secure Payment Icon" className="h-6 w-6 text-indigo-600" />
                            <span className="text-gray-900 font-bold tracking-wider whitespace-nowrap">SECURE PAYMENT</span>
                        </div>
                        <p className="text-sm text-gray-500 max-w-xs">Your transactions are 100% secure</p>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-200 pt-8 mb-8 max-w-7xl mx-auto"></div>

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-8">
                    <div className="lg:col-span-3">
                        <details className="lg:hidden border-b border-gray-200 pb-2">
                            <summary className="flex justify-between items-center text-lg text-gray-900 font-semibold cursor-pointer pb-2">
                                GET IN TOUCH
                                <span className="text-gray-500 details-arrow">⏷</span>
                            </summary>
                            <div className="pt-4 flex flex-col gap-2 text-left">
                                <p className="text-sm text-gray-600"><span className="font-medium">Address:</span> Plot 28-A, Block Phase 2, Johar Town, Lahore</p>
                                <p className="text-sm text-gray-600"><span className="font-medium">Email:</span> info@loyi.pk</p>
                                <p className="text-sm text-gray-600"><span className="font-medium">Phone:</span> +92 370 9446326</p>
                                <div className="flex gap-4 mt-4 items-center">
                                    {/* Social Icons links as in HTML */}
                                    <a href="#" className="text-gray-500 hover:text-indigo-600 transition"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9V4NGi4jiLPvEtqcMH5AkQRSsyJ77UaJjDQ&s" alt="Facebook" height="20" width="20" /></a>
                                    <a href="#" className="text-gray-500 hover:text-indigo-600 transition"><img src="https://static.vecteezy.com/system/resources/previews/016/716/450/non_2x/tiktok-icon-free-png.png" alt="Tiktok" height="20" width="20" /></a>
                                    <a href="#" className="text-gray-500 hover:text-indigo-600 transition"><img src="/Images/Facebook.png" alt="Instagram" height="22" width="22" /></a>
                                </div>
                            </div>
                        </details>
                        <div className="hidden lg:flex flex-col items-center lg:items-start text-center lg:text-left">
                            <h3 className="text-lg text-gray-900 font-semibold mb-4 border-b-2 border-indigo-500 pb-1">GET IN TOUCH</h3>
                            <div className="flex flex-col gap-2">
                                <p className="text-sm text-gray-600"><span className="font-medium">Address:</span> Plot 28-A, Block Phase 2, Johar Town, Lahore</p>
                                <p className="text-sm text-gray-600"><span className="font-medium">Email:</span> info@loyi.pk</p>
                                <p className="text-sm text-gray-600"><span className="font-medium">Phone:</span> +92 370 9446326</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        {/* COMPANY Section */}
                        <div className="hidden lg:block">
                            <h3 className="text-lg text-gray-900 font-semibold mb-4 border-b-2 border-indigo-500 pb-1">COMPANY</h3>
                            <ul className="flex flex-col gap-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">About Us</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Careers</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Store Locator</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Blog</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        {/* POLICIES Section */}
                        <div className="hidden lg:block">
                            <h3 className="text-lg text-gray-900 font-semibold mb-4 border-b-2 border-indigo-500 pb-1">POLICIES</h3>
                            <ul className="flex flex-col gap-2">
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Shipping Policy</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Return & Exchange</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Privacy Policy</a></li>
                                <li><a href="#" className="text-sm text-gray-600 hover:text-indigo-600 transition">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <h3 className="text-lg text-gray-900 font-semibold mb-4 border-b-2 border-indigo-500 pb-1">NEWSLETTER</h3>
                        <p className="text-sm text-gray-600 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex">
                            <input type="email" placeholder="Enter your email" className="bg-white border border-gray-300 px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                            <button className="bg-black text-white px-4 py-2 hover:bg-gray-800 transition">SUBSCRIBE</button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 text-center">
                    <p className="text-xs text-gray-500 uppercase tracking-widest">&copy; 2025, LOYI. ALL RIGHTS RESERVED.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
