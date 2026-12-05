
function App() {
  return (

    <div className='min-h-screen bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-800 flex items-center justify-center'>
      <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-slate-900/80  flex p-50 shadow-2xl backdrop-blur ">
       <div className="space-y-5 w-full">
  <input
    type="email"
    placeholder="Email"
    className="w-full rounded-xl bg-white px-40 py-2 text-slate-900 outline-none ring-1 ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500"
  />

  <input
    type="password"
    placeholder="Password"
    className="w-full rounded-xl bg-white px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500"
  />
</div>
      </div>
    </div>

  )

}

export default App
