import React from 'react'
import logo from "../../../assets/logo.png"
import Container from '../Container'

const Navbar = () => {
    return (
        <div className=' bg-[#1c1e4e]'>
            <Container>


                <div className='flex justify-between items-center py-[33px]'>
                    <div className="">
                        <img src={logo} className='' alt="" />
                    </div>
                    <div className="">
                        <div className=" flex items-center gap-x-[48px] ">
                            <ul className=' flex justify-between gap-x-[32px] text-white'>
                                <li className=' font-secondary font-medium text-[16px] leadin-[28px] '><a href="">Home</a></li>
                                <li className=' font-secondary font-medium text-[16px]  leadin-[28px]'><a href="">Features</a></li>
                                <li className=' font-secondary font-medium text-[16px]  '><a href="">Pricing</a></li>
                                <li className=' font-secondary font-medium text-[16px] leadin-[28px] '><a href="">FAQ</a></li>
                                <li className=' font-secondary font-medium text-[16px] leadin-[28px] '><a href="">Blog</a></li>
                            </ul>
                            <button className='font-secondary font-medium text-[16px] leadin-[28px] py-[16px] px-[48px] text-white border border-gray-300 rounded-4xl '>Coontact Us</button>
                        </div>
                    </div>

                </div>
            </Container>
        </div>
    )
}

export default Navbar
