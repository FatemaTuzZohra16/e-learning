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

const CourseDetails = () => {
  return (
    <div>
      <Navbar2 />
        <Container>
            <div className='relative mt-[32px]'>
                <img src={chero} alt="" />
                <div className="main">
                  <div className="left"></div>
                  <div className="right absolute bg-white pt-[30px] px-[29px] rounded-[20px]">
                    <img src={c1} alt="" />
                    <div className='flex justify-between items-center mt-5'>
                      <h2 className='font-Poppins font-semibold text-[45px] leading-auto tracking-[2%]'>$49.65</h2>
                      <p className='font-Poppins font-semibold text-[28px] leading-auto tracking-[2%] text-[#828282]'>$99.99</p>
                      <p className='font-Poppins font-semibold text-[28px] leading-auto tracking-[2%] text-[#828282]'>50% Off</p>
                    </div>
                    <p className='font-Poppins font-semibold text-[20px] leading-auto tracking-[2%] text-[#49BBBD] text-center'>11 hour left at this price</p>
                    <div className='bg-[#49BBBD] rounded-[12px]'>
                      <Link to='/'  className='font-Poppins font-bold text-[20px] leading-auto py-4 px-[177px] pt-9 pb-5 mb-5'>Buy Now</Link>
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
                  </div>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default CourseDetails