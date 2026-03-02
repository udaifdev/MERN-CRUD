import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { increment } from '../slices/counterSlice';
import {
  FaGlasses, FaEye, FaArrowRight, FaStar, FaTruck,
  FaShieldAlt, FaGem, FaRuler, FaPalette, FaClock,
  FaCheckCircle, FaSearch, FaUserCheck, FaShoppingBag,
  FaUserCircle, FaRegStar, FaRegGem
} from 'react-icons/fa';
import { BiHappyAlt, BiUser, BiCube, BiLayer } from 'react-icons/bi';
import { HiOutlineUser, HiOutlineCube, HiOutlineSparkles } from 'react-icons/hi';
import { IoMdPeople, IoIosPeople } from 'react-icons/io';

const Hero = () => {
  const { userInfo } = useSelector((state) => state.user);
  const { count } = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const incre = () => {
    dispatch(increment());
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F5F5] to-[#FFFFFF]">
      {/* Main Hero Section - Eyewear Banner */}
      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#FFFFFF] via-[#F8F8F8] to-[#F0F0F0] shadow-2xl my-6 sm:my-10 border border-[#636B2F]/10">

        {/* Optical Pattern - Eyeglass Frames Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-40 h-40 border-4 border-[#636B2F] rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-[#636B2F]/30 rounded-full"></div>
          <div className="absolute top-20 right-20 w-20 h-20 border-2 border-[#BACO95] rounded-full"></div>
          <div className="absolute bottom-40 left-20 w-32 h-32 border-2 border-[#D4DE95] rounded-full"></div>

          {/* Bridge pattern */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative w-48 h-24">
              <div className="absolute left-0 w-16 h-16 border-4 border-[#636B2F] rounded-full"></div>
              <div className="absolute right-0 w-16 h-16 border-4 border-[#636B2F] rounded-full"></div>
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-2 bg-[#636B2F]/30 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Floating Glasses Icons */}
        <div className="absolute top-20 left-10 text-6xl text-[#636B2F]/10 animate-float-slow">
          <FaGlasses />
        </div>
        <div className="absolute bottom-20 right-10 text-7xl text-[#BACO95]/10 animate-float">
          <FaGlasses />
        </div>
        <div className="absolute top-40 right-40 text-4xl text-[#D4DE95]/10 animate-float-fast">
          <FaEye />
        </div>

        <div className="relative z-10 px-8 py-12 sm:px-16 sm:py-16 lg:px-24 flex flex-col items-center text-center">

          {/* Premium Optical Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 mb-8 bg-white/80 backdrop-blur-xl rounded-full border border-[#636B2F]/20 shadow-lg">
            <FaGlasses className="text-[#636B2F] text-lg" />
            <span className="text-sm font-bold tracking-wider text-[#3D4721] uppercase">PREMIUM EYEWEAR COLLECTION</span>
            <FaStar className="text-[#636B2F] text-lg" />
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#3D4721] mb-4 leading-tight">
            See the World in
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#636B2F] to-[#3D4721] mt-4 text-6xl sm:text-7xl lg:text-8xl">
              Perfect Focus
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg sm:text-xl text-[#636B2F] mb-12 leading-relaxed">
            Discover our curated collection of premium eyewear. From classic frames to modern designs,
            each pair is crafted with precision optics and exceptional comfort for your perfect vision.
          </p>

          {/* Featured Eyewear Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {[
              { icon: FaUserCircle, text: 'Prescription Glasses', color: '#636B2F' },
              { icon: FaEye, text: 'Blue Light Blocking', color: '#3D4721' },
              { icon: FaRegGem, text: 'Designer Frames', color: '#636B2F' },
              { icon: FaShieldAlt, text: 'Impact Resistant', color: '#3D4721' }
            ].map((item, index) => (
              <div
                key={index}
                className="group px-5 py-3 bg-white rounded-xl border border-[#636B2F]/20 hover:border-[#636B2F] transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center gap-2">
                  <item.icon className="text-[#636B2F] text-lg" />
                  <span className="text-[#3D4721] font-medium">{item.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Optical Precision Counter - Styled as Lensometer Display */}
          <div className="relative group w-full max-w-2xl mx-auto mb-20">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#636B2F] via-[#BACO95] to-[#D4DE95] rounded-3xl blur opacity-40 group-hover:opacity-60 transition duration-1000"></div>
            <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-10 border-2 border-[#636B2F]/20">
              <div className="flex flex-col items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#636B2F]/10 rounded-full flex items-center justify-center">
                    <FaGlasses className="text-[#636B2F] text-xl" />
                  </div>
                  <p className="text-sm text-[#3D4721] font-bold tracking-wider uppercase">LENS PRESCRIPTION COUNTER</p>
                  <div className="w-12 h-12 bg-[#636B2F]/10 rounded-full flex items-center justify-center">
                    <FaGlasses className="text-[#636B2F] text-xl" />
                  </div>
                </div>

                <div className="flex items-center gap-12">
                  <div className="text-center">
                    <span className="text-7xl font-bold text-[#3D4721]">{count}</span>
                    <span className="block text-[#636B2F] mt-2 font-medium">prescriptions filled</span>
                  </div>

                  <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#636B2F]/30 to-transparent"></div>

                  <button
                    onClick={incre}
                    className="group/btn relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#636B2F] to-[#3D4721] text-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#636B2F]/30 hover:scale-105"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-[#D4DE95]/30 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000"></span>
                    <FaEye className="text-lg" />
                    <span className="font-bold">Try Virtual Try-On</span>
                    <FaArrowRight className="text-lg group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Diopter Display */}
                <div className="flex gap-4 mt-4">
                  {['SPH', 'CYL', 'AXIS', 'ADD'].map((label) => (
                    <div key={label} className="px-3 py-2 bg-[#F5F5F5] rounded-lg border border-[#636B2F]/10">
                      <span className="text-xs text-[#636B2F]">{label}</span>
                      <span className="block text-sm font-bold text-[#3D4721]">-2.50</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          {userInfo ? (
            <div className="relative group w-full max-w-md mx-auto">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#636B2F] to-[#3D4721] rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative bg-white rounded-2xl p-8 border-2 border-[#636B2F]/20">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#636B2F] to-[#3D4721] rounded-full flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">{userInfo.name.charAt(0)}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#3D4721] mb-2">
                    Welcome back, {userInfo.name}!
                  </h2>
                  <p className="text-[#636B2F] mb-4">Your virtual fitting room is ready</p>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#636B2F] text-white rounded-lg hover:bg-[#3D4721] transition-colors"
                  >
                    <FaShoppingBag />
                    <span>Continue Shopping</span>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-6 mt-8">
              <Link
                to="/login"
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-[#636B2F] to-[#3D4721] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#636B2F]/30 hover:-translate-y-1"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#D4DE95]/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                <FaUserCheck />
                <span>Sign In to Your Account</span>
              </Link>
              <Link
                to="/register"
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg font-bold text-[#636B2F] bg-white border-2 border-[#636B2F] rounded-xl overflow-hidden transition-all duration-300 hover:bg-[#636B2F] hover:text-white hover:-translate-y-1"
              >
                <BiHappyAlt className="text-xl" />
                <span>Create Account & Save 20%</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Virtual Try-On Features */}
      <div className="relative mt-20 px-8 sm:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center text-[#3D4721] mb-4">
          Try Before You Buy
        </h2>
        <p className="text-center text-[#636B2F] text-lg mb-12 max-w-2xl mx-auto">
          Experience our innovative virtual try-on technology from the comfort of your home
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: FaRuler,
              title: 'Perfect Fit Guarantee',
              desc: 'Advanced face mapping ensures your frames fit perfectly',
              features: ['Face shape analysis', 'Size recommendations', 'Fit guarantee']
            },
            {
              icon: FaPalette,
              title: 'Endless Styles',
              desc: 'Browse hundreds of frames in every color and material',
              features: ['Multiple color options', 'Material selection', 'Style matching']
            },
            {
              icon: FaGlasses,
              title: 'Virtual Try-On',
              desc: 'See how any frame looks on your face in real-time',
              features: ['Real-time preview', '360° view', 'Share with friends']
            }
          ].map((feature, index) => (
            <div key={index} className="group bg-white rounded-2xl p-8 border-2 border-[#636B2F]/10 hover:border-[#636B2F] transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 bg-[#636B2F]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#636B2F] transition-colors duration-300">
                <feature.icon className="text-3xl text-[#636B2F] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-[#3D4721] mb-3">{feature.title}</h3>
              <p className="text-[#636B2F] mb-4">{feature.desc}</p>
              <ul className="space-y-2">
                {feature.features.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-[#636B2F]">
                    <FaCheckCircle className="text-[#636B2F]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Lens Technology */}
      <div className="relative mt-32 px-8 sm:px-16 lg:px-24">
        <div className="bg-gradient-to-br from-[#FFFFFF] to-[#F5F5F5] rounded-[3rem] p-16 border-2 border-[#636B2F]/10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#3D4721] mb-6">
                Premium Lens Technology
              </h2>
              <p className="text-lg text-[#636B2F] mb-8 leading-relaxed">
                Our lenses feature the latest in optical technology for crystal clear vision and maximum comfort
              </p>

              <div className="space-y-6">
                {[
                  {
                    name: 'Blue Light Protection',
                    desc: 'Filter harmful blue light from digital screens',
                    benefit: 'Reduces eye strain'
                  },
                  {
                    name: 'Anti-Reflective Coating',
                    desc: 'Eliminate glare for clearer vision',
                    benefit: 'Perfect for night driving'
                  },
                  {
                    name: 'Photochromic Lenses',
                    desc: 'Automatically adjust to light conditions',
                    benefit: 'Indoor and outdoor use'
                  }
                ].map((lens, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-white rounded-xl border border-[#636B2F]/10">
                    <div className="w-12 h-12 bg-[#636B2F]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaEye className="text-[#636B2F] text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#3D4721]">{lens.name}</h4>
                      <p className="text-sm text-[#636B2F]">{lens.desc}</p>
                      <p className="text-xs text-[#636B2F]/70 mt-1">{lens.benefit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="aspect-square bg-gradient-to-br from-[#636B2F]/5 to-[#3D4721]/5 rounded-2xl flex items-center justify-center border-2 border-[#636B2F]/10">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-[#636B2F]/30 rounded-full"></div>
                    <div className="absolute inset-2 border-4 border-[#BACO95]/20 rounded-full"></div>
                    <div className="absolute inset-4 border-2 border-[#D4DE95]/30 rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Why Choose Us */}
      <div className="relative mt-32 px-8 sm:px-16 lg:px-24 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#3D4721] mb-4">
            The Perfect Vision Experience
          </h2>
          <p className="text-lg text-[#636B2F] max-w-2xl mx-auto">
            Why thousands of customers trust us with their eyewear needs
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: FaTruck, number: 'Free', title: 'Shipping', desc: 'On orders over $50' },
            { icon: FaClock, number: '30-Day', title: 'Returns', desc: 'Hassle-free returns' },
            { icon: FaShieldAlt, number: '2-Year', title: 'Warranty', desc: 'On all frames' },
            { icon: FaRegStar, number: '100%', title: 'Satisfaction', desc: 'Money-back guarantee' }
          ].map((item, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl border-2 border-[#636B2F]/10 hover:border-[#636B2F] transition-all duration-300">
              <div className="w-16 h-16 bg-[#636B2F]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-2xl text-[#636B2F]" />
              </div>
              <div className="text-2xl font-bold text-[#3D4721]">{item.number}</div>
              <div className="font-semibold text-[#636B2F]">{item.title}</div>
              <div className="text-sm text-[#636B2F]/70 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-16">
          {['Free Prescription Check', 'Insurance Accepted', 'FDA Approved', 'Expert Opticians'].map((badge, index) => (
            <div key={index} className="flex items-center gap-2 text-[#636B2F]">
              <FaCheckCircle className="text-[#636B2F]" />
              <span className="font-medium">{badge}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;