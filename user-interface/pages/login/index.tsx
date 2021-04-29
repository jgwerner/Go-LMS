export default function Login() {
  return (
    <>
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
    </>
  )
}