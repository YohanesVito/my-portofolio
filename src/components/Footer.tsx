export function Footer() {
  return (
    <footer className="border-t border-vintage-gray py-12 bg-vintage-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif font-bold text-vintage-tan mb-4">
              Portfolio
            </h3>
            <p className="text-vintage-cream/70">
              Crafting beautiful web experiences with modern technology and timeless design.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-serif font-bold text-vintage-tan mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["About", "Projects", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(item.toLowerCase())
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-vintage-cream/70 hover:text-vintage-tan transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-serif font-bold text-vintage-tan mb-4">
              Get In Touch
            </h3>
            <p className="text-vintage-cream/70 mb-2">vitorizki37@email.com</p>
            <p className="text-vintage-cream/70">Available for freelance work</p>
          </div>
        </div>
        
        <div className="border-t border-vintage-gray pt-8 text-center text-vintage-cream/60">
          <p className="font-serif">© 2024 Vito Rizki. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}