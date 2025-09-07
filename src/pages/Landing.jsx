import React, { useState } from "react";
import { Link } from "react-router-dom";
import GoogleSignIn from "../components/GoogleSignIn";

export default function Landing() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="font-sans bg-white text-dark">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <i className="fas fa-podcast text-3xl text-accent"></i>
            <span className="text-2xl font-bold">Podcast<span className="text-secondary">Manager</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="hover:text-accent transition">Features</a>
            <a href="#how-it-works" className="hover:text-accent transition">How It Works</a>
            <a href="#pricing" className="hover:text-accent transition">Pricing</a>
            <a href="#testimonials" className="hover:text-accent transition">Testimonials</a>
            <Link to="/register" className="bg-accent text-white px-6 py-2 rounded-full hover:bg-secondary transition">Sign Up</Link>
          </div>
          <button className="md:hidden text-accent">
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Manage Your Podcast Like a Pro—<span className="text-accent">Without the Cost</span></h1>
            <p className="text-lg text-gray-600 mb-8">An AI-powered platform to plan, organize, and publish your podcast episodes effortlessly.</p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/register" className="bg-accent text-white px-8 py-4 rounded-full hover:bg-secondary transition font-medium shadow-lg text-center">Get Started for Free</Link>
              <button className="border-2 border-accent text-accent px-8 py-4 rounded-full hover:bg-accent/10 transition font-medium">
                <i className="fas fa-play-circle mr-2"></i> Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center">
              <div className="flex -space-x-2">
                <img src="https://randomuser.me/api/portraits/women/12.jpg" className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                <img src="https://randomuser.me/api/portraits/women/44.jpg" className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
              </div>
              <p className="ml-4 text-gray-600">Join <span className="font-bold text-accent">1,200+</span> podcasters</p>
            </div>
          </div>
          <div className="md:w-1/2 mx-10 relative">
            <img src="https://illustrations.popsy.co/amber/digital-nomad.svg" alt="Podcast Illustration" className="w-full max-w-lg mx-auto" />
            {/* <div className="absolute -bottom-10 -left-10 bg-white p-4 rounded-xl shadow-lg hidden lg:block">
              <div className="flex items-center">
                <div className="bg-primary/20 p-3 rounded-full">
                  <i className="fas fa-calendar-check text-secondary text-xl"></i>
                </div>
                <div className="ml-3">
                  <p className="font-bold">AI Suggestions</p>
                  <p className="text-sm text-gray-500">Episode ideas ready!</p>
                </div>
              </div>
            </div> */}
            <div className="absolute -top-10 -right-10 bg-white p-4 rounded-xl shadow-lg hidden lg:block">
              <div className="flex items-center">
                <div className="bg-secondary/20 p-3 rounded-full">
                  <i className="fas fa-calendar-check text-secondary text-xl"></i>
                </div>
                <div className="ml-3">
                  <p className="font-bold">Schedule</p>
                  <p className="text-sm text-gray-500">Next episode in 2 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Cloud */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <p className="text-center text-gray-500 mb-8">Trusted by creators from</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <i className="fab fa-spotify text-4xl text-gray-400 hover:text-accent transition"></i>
            <i className="fab fa-apple text-4xl text-gray-400 hover:text-accent transition"></i>
            <i className="fab fa-google-play text-4xl text-gray-400 hover:text-accent transition"></i>
            <i className="fas fa-rss text-4xl text-gray-400 hover:text-accent transition"></i>
            <i className="fab fa-youtube text-4xl text-gray-400 hover:text-accent transition"></i>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to <span className="text-accent">Streamline</span> Your Podcast</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">From planning to publishing, we've got you covered with powerful tools designed for podcasters.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-primary/20 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-file-alt text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Script Management & Notes</h3>
              <p className="text-gray-600">Write, organize, and access your scripts all in one place. Never lose your show notes again.</p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-secondary/20 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-calendar-alt text-secondary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Episode Scheduling & Reminders</h3>
              <p className="text-gray-600">Plan your content calendar and get reminders so you never miss a publishing deadline.</p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-accent/20 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-upload text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Audio & Cover Upload</h3>
              <p className="text-gray-600">Direct upload to major platforms with automatic formatting for cover art and audio files.</p>
            </div>
            
            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-primary/20 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-robot text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Generated Content Suggestions</h3>
              <p className="text-gray-600">Stuck for ideas? Our AI analyzes your content and suggests relevant topics and guests.</p>
            </div>
            
            {/* Feature 5 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-secondary/20 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-microphone text-secondary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Gear Recommendations</h3>
              <p className="text-gray-600">Get personalized equipment suggestions based on your budget and recording environment.</p>
            </div>
            
            {/* Feature 6 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="bg-accent/20 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <i className="fas fa-language text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Multi-Language Support</h3>
              <p className="text-gray-600">Works seamlessly with regional languages and offers translation tools for global reach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How Podcast<span className="text-accent">Manager</span> Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Get started in minutes and transform your podcast workflow today.</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Step 1 */}
            <div className="relative md:w-1/3 text-center px-8 mb-12 md:mb-0">
              <div className="bg-primary/20 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-primary text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Sign Up in Seconds</h3>
              <p className="text-gray-600">Create your free account with email or social login. No credit card required.</p>
              <div className="absolute top-0 right-0 -mr-4 hidden md:block">
                <i className="fas fa-arrow-right text-2xl text-gray-300"></i>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="relative md:w-1/3 text-center px-8 mb-12 md:mb-0">
              <div className="bg-secondary/20 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-secondary text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Add Your Episodes</h3>
              <p className="text-gray-600">Import existing episodes or start fresh with our intuitive episode builder.</p>
              <div className="absolute top-0 right-0 -mr-4 hidden md:block">
                <i className="fas fa-arrow-right text-2xl text-gray-300"></i>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="md:w-1/3 text-center px-8">
              <div className="bg-accent/20 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                <span className="text-accent text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Publish & Track</h3>
              <p className="text-gray-600">Schedule releases and monitor performance with our analytics dashboard.</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <button className="bg-accent text-white px-8 py-3 rounded-full hover:bg-secondary transition font-medium shadow-lg">
              <i className="fas fa-play mr-2"></i> Watch How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <img src="https://illustrations.popsy.co/amber/designer.svg" alt="Benefits Illustration" className="w-full max-w-md mx-auto" />
            </div>
            <div className="lg:w-1/2 lg:pl-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Podcasters <span className="text-accent">Love</span> Our Platform</h2>
              
              <div className="space-y-6">
                <div className="flex">
                  <div className="bg-primary/20 p-3 rounded-full h-12 w-12 flex-shrink-0 flex items-center justify-center">
                    <i className="fas fa-dollar-sign text-primary"></i>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-lg">Affordable for Everyone</h4>
                    <p className="text-gray-600">Professional tools without the enterprise price tag. Perfect for independent creators.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="bg-secondary/20 p-3 rounded-full h-12 w-12 flex-shrink-0 flex items-center justify-center">
                    <i className="fas fa-magic text-secondary"></i>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-lg">AI That Actually Helps</h4>
                    <p className="text-gray-600">Our AI suggests content, optimizes your titles, and helps with SEO—without being intrusive.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="bg-accent/20 p-3 rounded-full h-12 w-12 flex-shrink-0 flex items-center justify-center">
                    <i className="fas fa-globe text-accent"></i>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-lg">Regional Language Support</h4>
                    <p className="text-gray-600">Create content in your native language with our specialized tools for non-English podcasts.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="bg-primary/20 p-3 rounded-full h-12 w-12 flex-shrink-0 flex items-center justify-center">
                    <i className="fas fa-headphones text-primary"></i>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-lg">All-In-One Solution</h4>
                    <p className="text-gray-600">No more juggling multiple apps. Everything you need in one beautifully designed platform.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Podcasters Are <span className="text-accent">Saying</span></h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Don't just take our word for it—hear from creators who've transformed their workflow.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Sarah J." className="w-12 h-12 rounded-full" />
                <div className="ml-4">
                  <h4 className="font-bold">Sarah J.</h4>
                  <p className="text-gray-500 text-sm">True Crime Podcaster</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">"The AI content suggestions have saved me hours of research time. I've doubled my episode output without sacrificing quality."</p>
              <div className="flex text-yellow-400">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                <img src="https://randomuser.me/api/portraits/men/54.jpg" alt="Miguel R." className="w-12 h-12 rounded-full" />
                <div className="ml-4">
                  <h4 className="font-bold">Miguel R.</h4>
                  <p className="text-gray-500 text-sm">Business Podcast</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">"As a non-native English speaker, the multilingual support is a game-changer. My Spanish episodes have never been smoother to produce."</p>
              <div className="flex text-yellow-400">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <div className="flex items-center mb-4">
                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Priya K." className="w-12 h-12 rounded-full" />
                <div className="ml-4">
                  <h4 className="font-bold">Priya K.</h4>
                  <p className="text-gray-500 text-sm">Health & Wellness</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">"From complete beginner to consistent publisher in weeks. The scheduling tools keep me accountable and my listeners engaged."</p>
              <div className="flex text-yellow-400">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, <span className="text-accent">Transparent</span> Pricing</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Choose the plan that fits your podcasting needs. No hidden fees, ever.</p>
          </div>
          
          <div className="flex flex-col lg:flex-row justify-center gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition flex-1 max-w-md">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <p className="text-gray-600">Perfect for getting started</p>
              </div>
              <div className="text-center mb-8">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Up to 5 episodes/month</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Basic script editor</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>1 platform publishing</span>
                </li>
                <li className="flex items-center text-gray-400">
                  <i className="fas fa-times text-red-400 mr-2"></i>
                  <span>No AI content suggestions</span>
                </li>
                <li className="flex items-center text-gray-400">
                  <i className="fas fa-times text-red-400 mr-2"></i>
                  <span>Limited analytics</span>
                </li>
              </ul>
              <Link to="/register" className="w-full border-2 border-accent text-accent py-3 rounded-full hover:bg-accent/10 transition font-medium block text-center">
                Get Started
              </Link>
            </div>
            
            {/* Premium Plan */}
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-accent relative flex-1 max-w-md">
              <div className="absolute top-0 right-0 bg-accent text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm font-medium">
                Most Popular
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <p className="text-gray-600">For serious podcasters</p>
              </div>
              <div className="text-center mb-8">
                <span className="text-4xl font-bold">$9</span>
                <span className="text-gray-500">/month</span>
                <p className="text-sm text-gray-500 mt-1">or $90/year (save 17%)</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Unlimited episodes</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Advanced script tools</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Multi-platform publishing</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>AI content suggestions</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Full analytics dashboard</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  <span>Priority support</span>
                </li>
              </ul>
              <Link to="/register" className="w-full bg-accent text-white py-3 rounded-full hover:bg-secondary transition font-medium shadow-lg block text-center">
                Start Free 14-Day Trial
              </Link>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600">Need more? <a href="#" className="text-accent font-medium hover:underline">Contact us</a> for team plans and enterprise solutions.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Start Managing Your Podcast <span className="text-dark">Today</span></h2>
          <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">Join thousands of podcasters who've simplified their workflow and focused on what matters—creating great content.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/register" className="bg-white text-accent px-8 py-4 rounded-full hover:bg-gray-100 transition font-medium shadow-lg text-center">Get Started for Free</Link>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition font-medium">Schedule a Demo</button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked <span className="text-accent">Questions</span></h2>
          
          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="border-b border-gray-200 pb-6">
              <button 
                className="flex justify-between items-center w-full text-left font-medium text-lg"
                onClick={() => toggleFaq(0)}
              >
                <span>Is there really no cost for the free plan?</span>
                <i className={`fas fa-chevron-down text-accent transition-transform ${openFaqIndex === 0 ? 'rotate-180' : ''}`}></i>
              </button>
              {openFaqIndex === 0 && (
                <div className="mt-4 text-gray-600">
                  <p>Yes! Our free plan is completely free forever with no credit card required. You get access to basic features that are perfect for new podcasters or those just starting out.</p>
                </div>
              )}
            </div>
            
            {/* FAQ 2 */}
            <div className="border-b border-gray-200 pb-6">
              <button 
                className="flex justify-between items-center w-full text-left font-medium text-lg"
                onClick={() => toggleFaq(1)}
              >
                <span>How does the AI content suggestion work?</span>
                <i className={`fas fa-chevron-down text-accent transition-transform ${openFaqIndex === 1 ? 'rotate-180' : ''}`}></i>
              </button>
              {openFaqIndex === 1 && (
                <div className="mt-4 text-gray-600">
                  <p>Our AI analyzes your existing content, show notes, and industry trends to suggest relevant topics, potential guests, and even episode structures. The more you use it, the better it gets at understanding your unique style.</p>
                </div>
              )}
            </div>
            
            {/* FAQ 3 */}
            <div className="border-b border-gray-200 pb-6">
              <button 
                className="flex justify-between items-center w-full text-left font-medium text-lg"
                onClick={() => toggleFaq(2)}
              >
                <span>Can I switch between monthly and yearly billing?</span>
                <i className={`fas fa-chevron-down text-accent transition-transform ${openFaqIndex === 2 ? 'rotate-180' : ''}`}></i>
              </button>
              {openFaqIndex === 2 && (
                <div className="mt-4 text-gray-600">
                  <p>Absolutely. You can change your billing preference at any time from your account settings. Changes will take effect at your next billing cycle.</p>
                </div>
              )}
            </div>
            
            {/* FAQ 4 */}
            <div className="border-b border-gray-200 pb-6">
              <button 
                className="flex justify-between items-center w-full text-left font-medium text-lg"
                onClick={() => toggleFaq(3)}
              >
                <span>What platforms can I publish to?</span>
                <i className={`fas fa-chevron-down text-accent transition-transform ${openFaqIndex === 3 ? 'rotate-180' : ''}`}></i>
              </button>
              {openFaqIndex === 3 && (
                <div className="mt-4 text-gray-600">
                  <p>We support direct publishing to Spotify, Apple Podcasts, Google Podcasts, and RSS feeds. We're constantly adding more platforms based on user feedback.</p>
                </div>
              )}
            </div>
            
            {/* FAQ 5 */}
            <div className="pb-6">
              <button 
                className="flex justify-between items-center w-full text-left font-medium text-lg"
                onClick={() => toggleFaq(4)}
              >
                <span>How do you handle regional languages?</span>
                <i className={`fas fa-chevron-down text-accent transition-transform ${openFaqIndex === 4 ? 'rotate-180' : ''}`}></i>
              </button>
              {openFaqIndex === 4 && (
                <div className="mt-4 text-gray-600">
                  <p>Our platform fully supports non-English characters and right-to-left languages. We also offer translation tools to help you reach a global audience while maintaining your local flavor.</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600">Still have questions? <a href="#" className="text-accent font-medium hover:underline">Contact our support team</a>—we're happy to help!</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <i className="fas fa-podcast text-3xl text-primary"></i>
                <span className="text-2xl font-bold">Podcast<span className="text-secondary">Manager</span></span>
              </div>
              <p className="text-gray-400 max-w-xs">The all-in-one platform for independent podcasters to create, manage, and grow their shows.</p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-primary transition"><i className="fab fa-twitter text-xl"></i></a>
                <a href="#" className="text-gray-400 hover:text-primary transition"><i className="fab fa-instagram text-xl"></i></a>
                <a href="#" className="text-gray-400 hover:text-primary transition"><i className="fab fa-facebook text-xl"></i></a>
                <a href="#" className="text-gray-400 hover:text-primary transition"><i className="fab fa-youtube text-xl"></i></a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold text-lg mb-4">Product</h4>
                <ul className="space-y-2">
                  <li><a href="#features" className="text-gray-400 hover:text-primary transition">Features</a></li>
                  <li><a href="#pricing" className="text-gray-400 hover:text-primary transition">Pricing</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Integrations</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Roadmap</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">Resources</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Blog</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Guides</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Help Center</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">API Docs</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-lg mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">About Us</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Careers</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Contact</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-primary transition">Privacy Policy</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 mb-4 md:mb-0">© 2023 PodcastManager. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-primary transition">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-primary transition">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-primary transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}


{  /* 
import React from "react";
import { Link } from "react-router-dom";
import GoogleSignIn from "../components/GoogleSignIn";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center px-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/5 rounded-2xl p-8 shadow-lg">
        <div className="text-white">
          <h1 className="text-4xl font-extrabold mb-4">PodPilot</h1>
          <p className="mb-6 text-slate-200">
            Plan, script and manage your podcast episodes — a clean, focused workflow for creators.
          </p>

          <div className="flex gap-4">
            <Link to="/register" className="px-5 py-3 bg-emerald-500 rounded-md text-white font-medium hover:bg-emerald-600">
              Get Started
            </Link>
            <Link to="/login" className="px-5 py-3 bg-transparent border border-slate-300 rounded-md text-slate-100 hover:bg-white/5">
              Sign In
            </Link>
          </div>

          <div className="mt-6 w-full">
            <p className="text-sm text-slate-300 mb-2">Or sign in with</p>
            <div className="bg-white/5 p-4 rounded-md inline-block">
              <GoogleSignIn />
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="w-80 h-80 bg-white/10 rounded-xl p-6 text-slate-200">
            <h3 className="text-lg font-semibold">Episode Planner</h3>
            <p className="mt-3 text-sm">Brainstorm ideas • versioned scripts • timestamped notes • tags</p>
            <div className="mt-5 space-y-2">
              <div className="text-xs bg-white/3 p-2 rounded">• Scripting editor with versions</div>
              <div className="text-xs bg-white/3 p-2 rounded">• Live session notes with timestamps</div>
              <div className="text-xs bg-white/3 p-2 rounded">• Tags & export to PDF/CSV</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
*/}