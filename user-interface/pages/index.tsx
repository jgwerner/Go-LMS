import Head from 'next/head'

export default function Home() {
  return (
    <div className="container mx-0">
        <div className="mx-auto">
          <h1 className="font-sans text-center subpixel-antialiased text-lg md:text-2xl lg:text-3xl">
              Hej ! Czego będziemy się dzisiaj uczyć ? 
          </h1>
        </div>
          <div className="py-20 mx-auto md:max-w-xl">
            <div className="grid grid-cols-1 gap-6 md:gap-10 mx-auto rounded-lg border-2 py-3 px-10 md:px-15 lg:px-20 border-blue-900">
            <label className="block">
              <span className="text-gray-600">
                Your email
              </span>
              <input type="text" className="mt-0 block w-full px-0.5 border-0 border-b-2 border-gray-200" placeholder="example@gmail.com"/>
            </label>
            <label className="block">
              <span className="text-gray-600">
                Your password
              </span>
              <input type="password" className="mt-0 block w-full px-0.5 border-0 border-b-2 border-gray-200" />
              </label>
              <div>
              <button className="py-2 w-full bg-green-700 hover:bg-green-500 text-white text-lg rounded-xl">Login</button>
              </div>
            </div>
          </div>
      <footer>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6 w-full bg-purple-800 px-2 py-2">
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
