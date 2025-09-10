function Layout({children}:{children:React.ReactNode}) {
  return (
    <div>
      <p
        className="bg-fuchsia-500 text-center px-2 rounded m-2"
      >🖼️ Lorem Picsum 🖼️</p>
      {children}
    </div>
  )
}

export default Layout


