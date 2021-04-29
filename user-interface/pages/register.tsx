export default function Register() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div className="md:col-span-2">
        <h1>That's simple!</h1>
      </div>
      <div>
        <label className="block text-gray-700">E-mail</label>
        <input type="email" placeholder="jkowslski@example.com"></input>
      </div>
      <div>
        <label className="block text-gray-700">Name</label>
        <input type="text" placeholder="Jan"></input>
      </div>
      <div>
        <label className="block text-gray-700">Surname</label>
        <input type="text" placeholder="Kowalski"></input>
      </div>
      <div>
        <label className="block text-gray-700">Password</label>
        <input type="password" placeholder="*********"></input>
      </div>
      <div>
        <label className="block text-gray-700">Date of birth</label>
        <input type="date"></input>
      </div>
      <div className="md:col-span-2">
          <button className="bg-green-300 p-3">Register now !</button>
      </div>
    </div>
 ) 
}