import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Vote,
  MessageSquare,
  Award,
  Calendar,
  BookOpen,
  Shield,
  Heart,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export function Home() {
  const { user } = useAuth();

  const features = [
    {
      icon: Users,
      title: "Student Clubs",
      description: "Join diverse clubs and organizations to pursue your interests and connect with like-minded peers.",
      color: "bg-blue-500",
    },
    {
      icon: Vote,
      title: "Elections",
      description: "Participate in democratic elections to choose your student representatives and leaders.",
      color: "bg-green-500",
    },
    {
      icon: MessageSquare,
      title: "Complaints & Appeals",
      description: "Submit complaints and appeals with transparent tracking and resolution processes.",
      color: "bg-orange-500",
    },
    {
      icon: Award,
      title: "Achievements",
      description: "Celebrate student achievements and recognize outstanding contributions to university life.",
      color: "bg-purple-500",
    },
  ];

  const stats = [
    { number: "12,547", label: "Active Students", icon: Users },
    { number: "47", label: "Student Clubs", icon: Award },
    { number: "15", label: "Ongoing Elections", icon: Vote },
    { number: "98%", label: "Satisfaction Rate", icon: Heart },
  ];

  const quickActions = [
    {
      title: "Join a Club",
      description: "Explore and join student organizations",
      link: user ? "/clubs" : "/login",
      icon: Users,
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      title: "Vote Now",
      description: "Participate in ongoing elections",
      link: user ? "/elections" : "/login",
      icon: Vote,
      color: "bg-green-600 hover:bg-green-700",
    },
    {
      title: "Submit Complaint",
      description: "Report issues or concerns",
      link: user ? "/complaints" : "/login",
      icon: MessageSquare,
      color: "bg-orange-600 hover:bg-orange-700",
    },
    {
      title: "Latest News",
      description: "Stay updated with university news",
      link: user ? "/posts" : "/login",
      icon: BookOpen,
      color: "bg-purple-600 hover:bg-purple-700",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Debre Berhan University
              <span className="block text-blue-200">Student Union</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto mb-8 leading-relaxed">
              Empowering students through democratic participation, community building, 
              and academic excellence. Your voice matters in shaping our university experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link
                  to="/dashboard"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
                  Go to Dashboard
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
                    Get Started
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <Link
                    to="/login"
                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Student Life
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform provides all the tools and services you need 
              to make the most of your university experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get started with the most popular features of our platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}>
                <Link
                  to={action.link}
                  className={`block ${action.color} text-white p-6 rounded-2xl transition-colors group`}>
                  <action.icon className="w-8 h-8 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                  <p className="text-sm opacity-90">{action.description}</p>
                  <ArrowRight className="w-5 h-5 mt-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Why Choose Our Student Union Platform?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                We're committed to providing the best digital experience for student 
                engagement and university life management.
              </p>
              <div className="space-y-4">
                {[
                  "Democratic and transparent processes",
                  "Real-time updates and notifications",
                  "Secure and reliable platform",
                  "Mobile-friendly design",
                  "24/7 support and assistance",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <Shield className="w-12 h-12 text-blue-200 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold mb-2">Secure</h4>
                    <p className="text-blue-100 text-sm">
                      Your data is protected with enterprise-grade security
                    </p>
                  </div>
                  <div className="text-center">
                    <Users className="w-12 h-12 text-blue-200 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold mb-2">Community</h4>
                    <p className="text-blue-100 text-sm">
                      Connect with thousands of fellow students
                    </p>
                  </div>
                  <div className="text-center">
                    <Vote className="w-12 h-12 text-blue-200 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold mb-2">Democratic</h4>
                    <p className="text-blue-100 text-sm">
                      Fair and transparent voting processes
                    </p>
                  </div>
                  <div className="text-center">
                    <Calendar className="w-12 h-12 text-blue-200 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold mb-2">Organized</h4>
                    <p className="text-blue-100 text-sm">
                      Stay on top of events and deadlines
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Get Involved?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of students who are already making their voices heard 
              and shaping the future of our university.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user && (
                <>
                  <Link
                    to="/register"
                    className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center">
                    Join Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <Link
                    to="/about"
                    className="border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-lg font-semibold text-lg hover:border-gray-500 hover:text-white transition-colors">
                    Learn More
                  </Link>
                </>
              )}
              {user && (
                <Link
                  to="/dashboard"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center">
                  Go to Dashboard
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}