import React from 'react'
import Container from '../../Layout/Container'
import education from '../../../assets/education.png'

const Education = () => {
    return (
        <div className='pt-[164px] pb-[205px]'>
            <Container>
                <div>
                    <div className='flex justify-between'>
                        <h3 className='font-Poppins font-medium text-[30px] leading-auto tracking-[2%] pb-[64px]'>Top  Education offers and deals are listed here</h3>
                        <p className='font-Poppins font-bold text-[20px] leading-auto text-[#49BBBD]'>See all</p>
                    </div>
                    <div className='flex gap-5'>
                        <img src={education} alt=""  className='max-w-[460px]'/>
                        <img src={education} alt=""  className='max-w-[460px]'/>
                        <img src={education} alt=""  className='max-w-[460px]'/>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Education