export default function AdminHome(){
  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Admin</h1>
      <ul className="space-y-2">
        <li><a className="underline" href="/admin/products">Manage Products</a></li>
        <li><a className="underline" href="/admin/categories">Manage Categories</a></li>
      </ul>
    </main>
  );
}
