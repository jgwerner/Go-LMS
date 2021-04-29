export default function Dashboard() {
  return (
    <div className="grid grid-rows-3 grid-cols-3 gap-4">
      <div>Logo</div>
      <div className="col-span-2 row-span-2">Content</div>
      <div className="row-span-2">Menu</div>
    </div>
  )
}