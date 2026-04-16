import { Link } from "react-router-dom";
import { Star, CheckCircle, Truck, Shield, Award } from "lucide-react";
import Layout from "@/components/layout/Layout";

const WelcomePage = () => {
  const features = [
    {
      icon: Truck,
      title: "Free Delivery",
      description: "Free shipping on orders above ₹500"
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "100% secure and encrypted checkout"
    },
    {
      icon: Award,
      title: "Quality Assured",
      description: "Warranty & guarantee on all products"
    },
    {
      icon: CheckCircle,
      title: "Easy Returns",
      description: "Hassle-free 30-day return policy"
    }
  ];

  const stats = [
    { number: "10+", label: "Years of Experience" },
    { number: "50K+", label: "Happy Customers" },
    { number: "5000+", label: "Products Sold" },
    { number: "4.8★", label: "Average Rating" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-cyan-500 to-blue-600 text-white">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-blue-300 opacity-3 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 z-10">
              <div className="inline-flex items-center gap-2 bg-white bg-opacity-10 px-4 py-2 rounded-full border border-white border-opacity-20 backdrop-blur-sm w-fit">
                <Star size={16} className="fill-yellow-300 text-yellow-300" />
                <span className="text-sm font-semibold">Trusted by Thousands</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                Welcome to
                <span className="block bg-gradient-to-r from-yellow-200 via-white to-yellow-100 bg-clip-text text-transparent">
                  Beula Agency
                </span>
              </h1>

              <p className="text-xl sm:text-2xl text-white/90 leading-relaxed max-w-2xl">
                Discover premium furniture and home essentials crafted for comfort and style. Over 10 years of excellence in quality and customer service.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 gap-2"
                >
                  <span>Explore Products</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-4 pt-8">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <p className="text-3xl font-bold">{stat.number}</p>
                    <p className="text-sm text-white/80">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Illustration/Image Area */}
            <div className="relative h-96 sm:h-full min-h-96 z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl border border-white border-opacity-20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Decorative furniture illustration */}
                  <div className="space-y-4">
                    <div className="w-64 h-40 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-2xl transform rotate-3 shadow-2xl"></div>
                    <div className="w-64 h-32 bg-gradient-to-br from-blue-300 to-cyan-300 rounded-2xl transform -rotate-2 shadow-2xl ml-8"></div>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative flex justify-center pb-8">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-white to-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Why Choose <span className="text-primary">Beula Agency?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We've been serving customers for over 10 years with quality products and exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-border"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-r from-primary/10 via-cyan-500/10 to-blue-600/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-muted-foreground">
              Have questions? We're here to help!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Email */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border border-border text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-4">support@beulafurniture.com</p>
              <p className="text-sm text-muted-foreground">Response within 24 hours</p>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border border-border text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Call Us</h3>
              <p className="text-muted-foreground mb-4">+91 XXXXX XXXXX</p>
              <p className="text-sm text-muted-foreground">Available 9 AM - 6 PM</p>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition border border-border text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Visit Us</h3>
              <p className="text-muted-foreground mb-4">123 Furniture Street, City</p>
              <p className="text-sm text-muted-foreground">Open Monday - Saturday</p>
            </div>
          </div>

          {/* Quick Contact Button */}
          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-cyan-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <span>Send Message</span>
              <span>✉️</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-5xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-foreground font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WelcomePage;
