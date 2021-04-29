import Head from 'next/head'
import Styled  from 'styled-components';

export default function Home() {
  return (
    <div>
      <div className="grid grid-cols-3 w-full bg-purple-800 h-24">
        <div className="col-span-2 px-2 py-3">
          logo
        </div>
        <div className="flex py-3">
          <span className="px-3">
            <a href="/pricing">Pricing</a></span>
          <span className="px-3">
            <a href="/contact">Contact us</a></span>
          <span className="px-3">
            <a href="/faq">FAQ</a></span>
        </div>       
      </div>
        <div className="mx-auto">
          <h1 className="font-sans text-center subpixel-antialiased text-lg md:text-2xl lg:text-3xl py-10">
              Hey ! What do you want to learn today ? 
          </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 text-center">
        <div>
          <a href="/course/free">Free course overwiew</a>
        </div>
        <div>
          <a href="/login">Log in</a>
        </div>
        <div className="col-span-2">
          OR
        </div>
        <div className="col-span-2">
          <a href="/register">Create Account</a>
        </div>
      </div>
      <footer>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6 w-full bg-purple-100 px-2 py-2">
        <div>
          <h2>Section footer here</h2>
           <ul>
            <li>Link 1</li>
            <li>Link 2</li>
            <li>Link 3</li>
           </ul>
        </div>
        <div>
          <h2>Section 2</h2>
           <ul>
            <li>Link 1</li>
            <li>Link 2</li>
            <li>Link 3</li>
           </ul>
        </div>
        <div>
          <h2>Section 3</h2>
           <ul>
            <li>Link1</li>
            <li>Link2</li>
            <li>Link3</li>
           </ul>
        </div>
      </div>
    </footer>
    </div>
  )
}
