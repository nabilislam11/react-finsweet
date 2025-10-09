import React from 'react'
import Container from '../Container'
import logo from '../../../assets/logo.png'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { CiTwitter } from 'react-icons/ci'

const Footer = () => {
    return (
        <>

            <div className='bg-[#1c1e53]'>
                <Container>
                    <div className="flex justify-around pt-[96px] ">
                        <div className=" ">
                            <div className="pb-[86px] flex flex-col gap-y-[23px] ">
                                <div className="w-[160px] h-[32px] ">
                                    <img src={logo} alt="" />
                                </div>
                                <p className=' font-secondary font-medium text-[16px] leadin-[28px] text-white w-[399px]'> We are always open to discuss your project and improve your online presence.</p>
                            </div>
                            <div className="bg-[#fcd980] py-[17px] flex justify-around items-center ">
                                <div className="flex flex-col gap-x-[1px] ">
                                    <p className=' font-secondary font-medium text-[18px] leadin-[32px]'>Email me at</p>
                                    <a className=' font-secondary font-normal  text-[18px] leadin-[28px]' href="">contact@website.com</a>
                                </div>
                                <div className="flex flex-col gap-x-[1px] ">
                                    <p className=' font-secondary font-medium text-[18px] leadin-[32px]' >Call us</p>
                                    <a className=' font-secondary font-normal text-[18px] leadin-[18px]' href="">0927 6277 28525</a>
                                </div>

                            </div>
                        </div>
                        <div className="">
                            <h2 className=' font-secondary font-medium text-[24px] leadin-[36px] text-white  '>Lets Talk!</h2>
                            <p className=' font-secondary font-normal text-[16px] leadin-[28px] mt-[14px] mb-[28px] text-white w-[399px] ' >We are always open to discuss your project, improve your online presence and help with your UX/UI design challenges.</p>
                            <div className="flex gap-x-[26px] text-white ">
                                <a href=""><FaFacebook size={16} /></a>
                                <a href=""><CiTwitter size={16} /></a>
                                <a href=""><FaInstagram size={16} /></a>
                                <a href=""><FaLinkedin size={16} /></a>
                            </div>
                        </div>
                    </div>

                </Container>

            </div>
            <Container>
                <div className="flex justify-between py-[32px] ">
                    <div className="">
                        <p className=' font-secondary font-medium text-[16px] leadin-[28px]'>Copyright 2022, Finsweet.com</p>
                    </div>
                    <div className="">
                        <ul className=' flex justify-between gap-x-[32px] text-black'>
                            <li className=' font-secondary font-medium text-[16px] leadin-[28px]'><a href="Home"></a></li>
                            <li className=' font-secondary font-medium text-[16px] leadin-[28px]'><a href="About us"></a></li>
                            <li className=' font-secondary font-medium text-[16px] leadin-[28px]'><a href="Features"></a></li>
                            <li className=' font-secondary font-medium text-[16px] leadin-[28px]'><a href="Pricing"></a></li>
                            <li className=' font-secondary font-medium text-[16px] leadin-[28px]'><a href="FAQ"></a></li>
                            <li className=' font-secondary font-medium text-[16px] leadin-[28px]'><a href="Blog"></a></li>
                        </ul>
                    </div>
                </div>
            </Container>
        </>
    )
}

export default Footer
