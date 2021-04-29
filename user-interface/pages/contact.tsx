export default function Contact() {
  return (
    <div className="">
      <div className="flex justify-center">
        <div>
          <p>Contact us !</p>
        </div>    
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 px-10">
        <div>
          <label className="block text-gray-700">Your name</label>
          <input className="shadow border border-gray-500 mb-3 text-gray-500 rounded-md w-full" type="text" placeholder="John"></input>
        </div>
        <div>
          <label className="block text-gray-700">Phone number</label>
          <input className="shadow border border-gray-500 mb-3 text-gray-500 rounded-md w-full" type="text" placeholder="+48 123 456 789"></input>          
        </div>
        <div>
          <label className="block text-gray-700">Select the closest topic</label>
          <select className="shadow border border-gray-500 mb-3 text-gray-500 rounded-md w-full">
            <option>Idea 1</option>
            <option>Idea 2</option>
            <option>Idea 3</option>
            <option>Idea 4</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-700" >Message</label>
          <textarea className="shadow border border-gray-500 mb-3 text-gray-500 rounded-md w-full"></textarea>
        </div>
        <div className="span-cols-2 flex justify-center">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-md px-2 py-2">Ok, Send</button>
        </div>
      </div>
    </div>
  )
}