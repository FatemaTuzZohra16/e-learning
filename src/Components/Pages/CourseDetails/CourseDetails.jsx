import React from 'react'
import Container from '../../Layout/Container'
import chero from '../../../assets/chero.png'
import c1 from '../../../assets/c1.png'
import Navbar2 from '../../Navbar/Navbar2'
import { Link } from 'react-router'
import { FaSun } from "react-icons/fa";
import { FaCamera } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
import { BiSortUp } from "react-icons/bi";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { RiTelegram2Fill } from "react-icons/ri";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import line from '../../../assets/line.png'
import logoWemen from '../../../assets/logoWemen.png'
import Articles from '../BlockPage/Articles'
import Classroom from '../../Classroom/Classroom'
import Education from './Education'
import Footer from '../../Footer/Footer'

const CourseDetails = () => {
  return (
    <div>
      <Navbar2 />
      <div className='relative mt-[32px] mb-[100px]'>
        <img src={chero} alt="" />
      </div>
        <Container>
            <div>
                <div className="main flex gap-5 relative">
                  <div className="left max-w-[65%] mt-[60px]">
                    <div className='flex gap-[50px] items-center mb-[83px]'>
                      <p className='max-w-[200px] max-h-[63px] rounded-[12px] bg-[#E5E5E5] hover:bg-[#49BBBD] py-4 px-[50px] font-Poppins font-bold text-[20px] leading-auto hover:text-white'>Overview</p>
                      <p className='max-w-[200px] max-h-[63px] rounded-[12px] bg-[#E5E5E5] hover:bg-[#49BBBD] py-4 px-[50px] font-Poppins font-bold text-[20px] leading-auto hover:text-white'>Overview</p>
                      <p className='max-w-[200px] max-h-[63px] rounded-[12px] bg-[#E5E5E5] hover:bg-[#49BBBD] py-4 px-[50px] font-Poppins font-bold text-[20px] leading-auto hover:text-white'>Overview</p>
                      <p className='max-w-[200px] max-h-[63px] rounded-[12px] bg-[#E5E5E5] hover:bg-[#49BBBD] py-4 px-[50px] font-Poppins font-bold text-[20px] leading-auto hover:text-white'>Overview</p>
                    </div>
                    <div className='bg-[#E2F0FF] rounded-[20px] p-[50px]'>
                      <div className='flex justify-between gap-5'>
                        <div className="left bg-white py-6 px-12 rounded-[20px] text-center">
                          <h2 className='font-Poppins font-semibold text-[30px] leading-auto tracking-[2%] text-[#959595]'>4 out of 5</h2>
                          <div className="stars flex justify-center items-center gap-2 text-[#FDB022] py-6">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />                            
                          </div>
                          <p className='font-Poppins text-[20px] leading-auto tracking-[2%] text-[#959595]'>Top Raiting</p>
                        </div>
                        <div className="right">
                          <div className='flex gap-[12px] items-center'>
                            <p className='font-Poppins text-[20px] leading-auto tracking-[2%] text-[#959595] pb-3'>5 Stars</p>
                            <img src={line} alt="" />
                          </div>
                          <div className='flex gap-[12px] items-center'>
                            <p className='font-Poppins text-[20px] leading-auto tracking-[2%] text-[#959595] pb-3'>4 Stars</p>
                            <img src={line} alt="" />
                          </div>
                          <div className='flex gap-[12px] items-center'>
                            <p className='font-Poppins text-[20px] leading-auto tracking-[2%] text-[#959595] pb-3'>3 Stars</p>
                            <img src={line} alt="" />
                          </div>
                          <div className='flex gap-[12px] items-center'>
                            <p className='font-Poppins text-[20px] leading-auto tracking-[2%] text-[#959595] pb-3'>2 Stars</p>
                            <img src={line} alt="" />
                          </div>
                          <div className='flex gap-[12px] items-center'>
                            <p className='font-Poppins text-[20px] leading-auto tracking-[2%] text-[#959595]'>1 Stars</p>
                            <img src={line} alt="" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between pt-[66px] pb-[22px]">
                          <div className="flex gap-4">
                            <img src={logoWemen} alt="" />
                          <div>
                            <h4 className='font-Poppins font-medium text-[18px] leading-auto tracking-[2%]'>Lina</h4>
                            <div className="stars flex items-center gap-2 text-[#FDB022] pt-2">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />                            
                          </div>
                          <p className='font-Poppins text-[20px] leading-[180%]
                          tracking-[2%] text-[#696984] pt-[34px] pb-[22px]'>Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...</p>
                          <div className='border border-[#696984]'></div>
                          </div>
                          </div>
                          <p className='font-Poppins font-medium text-[14px] leading-[180%] tracking-[2%] text-[#696984]'>3 Month</p>
                        </div>
                        <div className="flex justify-between pt-[24px]">
                          <div className="flex gap-4">
                            <img src={logoWemen} alt="" />
                          <div>
                            <h4 className='font-Poppins font-medium text-[18px] leading-auto tracking-[2%]'>Lina</h4>
                          <p className='font-Poppins text-[20px] leading-[180%]
                          tracking-[2%] text-[#696984] pt-[34px] pb-[22px]'>Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...</p>
                          </div>
                          </div>
                          <p className='font-Poppins font-medium text-[14px] leading-[180%] tracking-[2%] text-[#696984]'>3 Month</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="right max-w-[35%] absolute top-[-316px] left-[980px] bg-white pt-[30px] px-[29px] rounded-[20px]">
                    <img src={c1} alt="" />
                    <div className='flex justify-between items-center mt-5'>
                      <h2 className='font-Poppins font-semibold text-[45px] leading-auto tracking-[2%]'>$49.65</h2>
                      <p className='font-Poppins font-semibold text-[28px] leading-auto tracking-[2%] text-[#828282]'>$99.99</p>
                      <p className='font-Poppins font-semibold text-[28px] leading-auto tracking-[2%] text-[#828282]'>50% Off</p>
                    </div>
                    <p className='font-Poppins font-semibold text-[20px] leading-auto tracking-[2%] text-[#49BBBD] text-center'>11 hour left at this price</p>
                    <div className='bg-[#49BBBD] rounded-[12px] my-8'>
                      <Link to='/'  className='font-Poppins font-bold text-[20px] leading-auto py-4 flex justify-center'>Buy Now</Link>
                    </div>
                      <div className='border text-[#8E8EA3]'></div>
                      <div>
                        <h2 className='font-Poppins font-semibold text-[30px] leading-auto tracking-[2%] pt-[30px] pb-[34px]'>This Course included</h2>
                        <div>
                          <div className="flex items-center gap-3">
                            <FaSun  size={20}  className='text-[#49BBBD]'/>
                            <p className='font-Poppins font-semibold text-[14px] leading-auto tracking-[2%] mb-3 text-[#696984]'>Money Back Guarantee</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <FaCamera  size={20}  className='text-[#49BBBD]'/>
                            <p className='font-Poppins font-semibold text-[14px] leading-auto tracking-[2%] mb-3 text-[#696984]'>Access on all devices</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <FaFileAlt  size={20}  className='text-[#49BBBD]'/>
                            <p className='font-Poppins font-semibold text-[14px] leading-auto tracking-[2%] mb-3 text-[#696984]'>Certification of completion</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <BiSortUp  size={20}  className='text-[#49BBBD]'/>
                            <p className='font-Poppins font-semibold text-[14px] leading-auto tracking-[2%] mb-8 text-[#696984]'>32 Moduls</p>
                          </div>
                        </div>
                      </div>
                      <div className='border text-[#8E8EA3]'></div>
                      <div>
                        <h2 className='font-Poppins font-semibold text-[30px] leading-auto tracking-[2%] pt-9 pb-8'>Training 5 or more people</h2>
                        <p className='font-Poppins text-[14px] leading-[180%] tracking-[2%] text-[#696984] pb-10'>Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...</p>
                      </div>
                      <div className='border text-[#8E8EA3]'></div>
                      <h2 className='font-Poppins font-semibold text-[30px] leading-auto tracking-[2%] py-10'>Share this course</h2>
                      <div className="icons flex gap-6">
                        <div className='w-8 h-8 bg-[#696984] text-white rounded-full flex justify-center items-center hover:bg-[#FF0000]'>
                          <FaTwitter  size={16}/>
                        </div>
                        <div className='w-8 h-8 bg-[#696984] text-white rounded-full flex justify-center items-center hover:bg-[#FF0000]'>
                          <FaFacebook  size={16}/>
                        </div>
                        <div className='w-8 h-8 bg-[#696984] text-white rounded-full flex justify-center items-center hover:bg-[#FF0000]'>
                          <FaYoutube  size={16}/>
                        </div>
                        <div className='w-8 h-8 bg-[#696984] text-white rounded-full flex justify-center items-center hover:bg-[#FF0000]'>
                          <FaInstagram  size={16}/>
                        </div>
                        <div className='w-8 h-8 bg-[#696984] text-white rounded-full flex justify-center items-center hover:bg-[#FF0000]'>
                          <RiTelegram2Fill  size={16}/>
                        </div>
                        <div className='w-8 h-8 bg-[#696984] text-white rounded-full flex justify-center items-center hover:bg-[#FF0000]'>
                          <IoLogoWhatsapp  size={16}/>
                        </div>
                      </div>
                  </div>
                </div>
            </div>
        </Container>
        <Articles title="Marketing Articles" />
        <Classroom />
        <Education />
        <Footer />
    </div>
  )
}

export default CourseDetails