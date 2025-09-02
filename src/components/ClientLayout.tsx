"use client";

// import Navbar from "./navbar/Navbar";

export default function ClientLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="grid pt-8 gap-3">
      {/* <Navbar /> */}
      <main
        className={`duration-300 w-[90%]`}
        style={{margin: "0 auto", paddingBottom: '35px'}}
      >
        {children}
      </main>
    </div>
  );
}