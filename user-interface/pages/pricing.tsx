export default function Pricing() {
  return (
    <div>
      <div>Pricing</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-3">
        <div className="grid grid-cols-1 bg-yellow-300 rounded-md p-3 divide-y divide-green-500">
          <div className="justify-center">Title</div>
          <div>Features</div>
          <div>Price</div>
        </div>
        <div className="grid grid-cols-1 bg-yellow-300 rounded-md p-3 divide-y divide-green-500">
          <div className="justify-center">Title</div>
          <div>Features</div>
          <div>Price</div>
        </div>
        <div className="grid grid-cols-1 bg-yellow-300 rounded-md p-3 divide-y divide-green-500">
          <div className="justify-center">Title</div>
          <div>Features</div>
          <div>Price</div>
        </div>
      </div>
    </div>
  )
}