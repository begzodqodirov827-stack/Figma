import "./App.css";

function App() {
  return (
    <div>
      <header className="font-sans overflow-x-hidden">
        <div className="w-full bg-[#A5C926] py-2.5">
          <div className="container mx-auto px-5 flex justify-between items-center">
            <div className="flex gap-8">
              <p className="text-white text-sm">
                Call Us: +1 213 974-5989
              </p>
              <p className="text-white text-sm">
                Email: toystore@template.com
              </p>
            </div>
            <div className="flex items-center gap-4">
              <img src="/image/Frame (38).png" alt="" />
              <img src="/image/Frame (39).png" alt="" />
              <img src="/image/Frame (40).png" alt="" />
              <img src="/image/Frame (41).png" alt="" />
              <img src="/image/Frame (42).png" alt="" />
            </div>
          </div>
        </div>
        <nav className="w-full bg-white py-6">
          <div className="container mx-auto px-5 flex justify-between items-center">
            <h2 className="text-4xl font-medium">ToyStore</h2>
            <ul className="flex items-center gap-9">
              <li>Catalog</li>
              <li>Delivery</li>
              <li>About</li>
              <li>Contacts</li>
            </ul>
            <div className="flex items-center gap-3">
              <span>Cart</span>
              <img src="/image/magazin.png" alt="" className="w-6 h-6" />
              <span className="w-6 h-6 rounded-full bg-[#A5C926] flex justify-center items-center text-white text-xs font-bold">
                0
              </span>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative w-full overflow-hidden">
          <img 
            src="/image/IMAGE (55).png" 
            alt="Toy Store Hero Banner" 
            className="w-full h-auto object-cover max-h-600px" 
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-white rounded-2xl flex flex-col items-center justify-center p-8 shadow-sm">
              <p className="text-sm font-medium text-[#A5C926] mb-4 uppercase tracking-wider">
                Say Hello to ToyStore!
              </p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight text-center text-gray-800">
                Free Ecommerce <br /> Template for Webflow
              </h1>
              <button className="mt-8 px-8 py-3 bg-[#A5C926] hover:bg-[#94b522] transition-colors rounded-full text-white font-medium shadow-sm">
                Open Catalog
              </button>
            </div>
          </div>
        </section>
        <section className="w-full bg-[#f8f9fa] py-16">
  <div className="container mx-auto px-5">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      
      <div className="bg-[#FFC12B] rounded-2xl p-8 flex items-center justify-between min-h-220px relative overflow-hidden">
        <div className="flex flex-col items-start z-10 max-w-[60%] pl-28 md:pl-32">
          <h3 className="text-white text-2xl font-bold mb-4">
            Stuffed Animals
          </h3>
          <button className="bg-white text-black text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
        <img 
          src="/image/IMAGE (56).png" 
          alt="Stuffed Animals" 
          className="absolute left-4 top-1/2 -translate-y-1/2 h-[120%] object-contain"
        />
      </div>

      <div className="bg-[#FB416F] rounded-2xl p-8 flex items-center justify-between min-h-220px relative overflow-hidden">
        <div className="flex flex-col items-start z-10 max-w-[60%] pr-28 md:pr-32">
          <h3 className="text-white text-2xl font-bold mb-4">
            Wooden Toys
          </h3>
          <button className="bg-white text-black text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
        <img 
          src="/image/IMAGE (57).png" 
          alt="Wooden Toys" 
          className="absolute right-4 top-1/2 -translate-y-1/2 h-[110%] object-contain"
        />
      </div>

    </div>
  </div>
        </section>
        <section className="py-20">
  <div className="container mx-auto px-5">

    <div className="flex justify-between items-center mb-5">
      <div>
        <h2 className="text-3xl font-semibold">Stuffed Animals</h2>
        <div className="w-24 h-1 bg-[#A5C926] mt-3 rounded"></div>
      </div>

      <button className="flex items-center gap-2 text-sm font-medium">
        See All Toys
        <span>➜</span>
      </button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (56).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Teddy Bear</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $30.00 USD
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (58).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Mega Plush Toy</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $38.00 USD
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (59).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Cute Dog</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $24.00 USD
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (60).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Little Friend</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $27.00 USD
        </button>
      </div>

    </div>

    <div className="flex justify-between items-center mb-5">
      <div>
        <h2 className="text-3xl font-semibold">Wooden Toys</h2>
        <div className="w-24 h-1 bg-[#A5C926] mt-3 rounded"></div>
      </div>

      <button className="flex items-center gap-2 text-sm font-medium">
        See All Toys
        <span>➜</span>
      </button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (57).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Happy Flower</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $38.00 USD
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (61).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Lift Machine</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $24.00 USD
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (63).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Wooden Camera</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $32.00 USD
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6 text-center">
        <img
          src="/image/IMAGE (64).png"
          alt=""
          className="mx-auto h-44 object-contain"
        />
        <h3 className="mt-4 text-lg font-medium">Little Rabbit</h3>
        <button className="mt-4 bg-[#A5C926] text-white rounded-full px-5 py-2 text-sm">
          $16.00 USD
        </button>
      </div>

    </div>

  </div>
        </section>
        <section className="w-full py-20">
  <div
    className="relative w-full h-[640px] bg-cover bg-center bg-no-repeat overflow-hidden"
    style={{
      backgroundImage: "url('/image/IMAGE (65).png')",
    }}
  >
    <div className="absolute inset-0 bg-black/10"></div>

    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">

      <p className="text-sm uppercase tracking-[2px] mb-5">
        About The Shop
      </p>

      <h2 className="text-6xl font-medium mb-8">
        Watch Our Story
      </h2>

      <p className="max-w-2xl text-lg leading-8 text-gray-100 mb-10">
        There is no magic formula to write perfect ad copy. It is based on a
        number of factors, including ad placement, demographic, even the
        consumer's mood.
      </p>

          <button className="w-20 h-20 bg-[#A5C926] transition flex items-center justify-center mx-auto shadow-lg">
            <img src="/image/IMAGE (67).png" alt="" />
            </button>

    </div>
  </div>
        </section>
        <section className="max-w-7xl mx-auto py-28 px-6">

  <div className="text-center mb-24">
    <p className="text-[#A5C926] text-sm mb-3">
      Made for Webflow
    </p>

    <h2 className="text-5xl font-medium leading-tight">
      Simple & Colorful Ecommerce
      <br />
      Template for Your Business
    </h2>
  </div>

  <div className="grid grid-cols-2 items-center gap-24">

    <div>

      <h2 className="text-5xl font-medium mb-8">
        Available for FREE!
      </h2>

      <div className="w-20 h-1 bg-[#A5C926] rounded-full mb-10"></div>

      <p className="text-gray-500 leading-8 max-w-md mb-10">
        A successful marketing plan relies heavily on the pulling-power of
        advertising copy. Writing result-oriented ad copy is difficult,
        as it must appeal to, entice, and convince consumers to take
        action. There is no magic formula to write perfect ad copy.
      </p>

      <button className="bg-[#A5C926] px-8 py-4 rounded-full text-white hover:bg-[#8db61d] duration-300">
        GET IT NOW
      </button>

    </div>

    <div className="flex justify-end">
      <img
        src="/image/IMAGE (66).png"
        alt=""
        className="w-570px h-320px rounded-3xl object-cover"
      />
    </div>

  </div>

        </section>
        <section className="py-24">
  <div className="max-w-7xl mx-auto bg-white rounded-[16px] shadow-sm px-16 py-10 flex items-center justify-between">

    <div className="flex items-center gap-6">

      <div className="w-20 h-20 bg-[#A5C926] flex items-center justify-center">
        <img
          src="/image/IMAGE (68).png"
          alt=""
          className="w-8 h-8"
        />
      </div>

      <h2 className="text-[32px] font-medium leading-tight">
        Subscribe to our newsletter
        <br />
        & get <span className="text-[#A5C926]">10% discount!</span>
      </h2>

    </div>

    <div className="flex items-center gap-4">

      <input
        type="email"
        placeholder="Enter your email"
        className="w-[380px] h-[60px] rounded-full border border-gray-300 px-6 outline-none focus:border-[#A5C926]"
      />

      <button className="bg-[#A5C926] hover:bg-[#92b91d] duration-300 text-white px-10 h-[60px] rounded-full">
        Send
      </button>

    </div>

  </div>
        </section>
        <section className="py-28 bg-white">

  <div className="max-w-7xl mx-auto text-center">

    <p className="text-[#A5C926] text-sm mb-3">
      @ElasticThemes
    </p>

    <h2 className="text-[42px] font-medium mb-20">
      We're on Instagram!
    </h2>

    <div className="grid grid-cols-6 gap-6 mb-20">

      <img
        src="/image/IMAGE (69).png"
        alt=""
        className="w-full h-200px object-cover"
      />

      <img
        src="/image/Frame (44).png"
        alt=""
        className="w-full h-200px object-cover"
      />

      <img
        src="/image/Frame (45).png"
        alt=""
        className="w-full h-200px object-cover"
      />

      <img
        src="/image/Frame (46).png"
        alt=""
        className="w-full h-200px object-cover"
      />

      <img
        src="/image/Frame (47).png"
        alt=""
        className="w-full h-200px object-cover"
      />

      <img
        src="/image/Frame (48).png"
        alt=""
        className="w-full h-200px object-cover"
      />

    </div>

    <button className="px-10 py-4 rounded-full bg-[#A5C926] text-white hover:bg-[#91b91e] duration-300">
      See More Photos
    </button>

  </div>

</section>
      </main>

    <footer className="bg-[#99C221] text-white py-8 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-white/20">
          <div className="text-2xl font-bold tracking-wide">
            ToyStore
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#" className="hover:opacity-80 transition">Home</a>
            <a href="#" className="hover:opacity-80 transition">Catalog</a>
            <a href="#" className="hover:opacity-80 transition">Delivery</a>
            <a href="#" className="hover:opacity-80 transition">About</a>
            <a href="#" className="hover:opacity-80 transition">Contacts</a>
          </nav>

          <div className="flex items-center gap-4"> 
            <img src="/image/Frame (38).png" alt="Twitter" className="h-5 w-auto object-contain cursor-pointer hover:opacity-80 transition" /> 
            <img src="/image/Frame (39).png" alt="Facebook" className="h-5 w-auto object-contain cursor-pointer hover:opacity-80 transition" /> 
            <img src="/image/Frame (40).png" alt="Instagram" className="h-5 w-auto object-contain cursor-pointer hover:opacity-80 transition" /> 
            <img src="/image/Frame (41).png" alt="Pinterest" className="h-5 w-auto object-contain cursor-pointer hover:opacity-80 transition" /> 
            <img src="/image/Frame (42).png" alt="YouTube" className="h-5 w-auto object-contain cursor-pointer hover:opacity-80 transition" /> 
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs text-white/80">
          <div>
            Created with love by <a href="#" className="underline hover:text-white">Elastic Themes</a>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <span>Powered by <a href="#" className="underline hover:text-white">Webflow</a></span>
            <span>•</span>
            <a href="#" className="hover:underline">Style Guide</a>
            <span>•</span>
            <a href="#" className="hover:underline">Licensing</a>
          </div>
        </div>
      </div>
    </footer>
    </div>
  );
}

export default App;
