/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Route, Switch } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import ProductPage from "@/pages/ProductPage";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-black text-white selection:bg-brand-blue selection:text-brand-black">
      <Navbar />
      
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/shop" component={Shop} />
          <Route path="/product/:id" component={ProductPage} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          
          {/* Fallback to Home for 404 */}
          <Route>
            <div className="min-h-screen flex items-center justify-center pt-20">
              <div className="text-center">
                <h1 className="display-text text-8xl mb-4 text-brand-blue">404</h1>
                <p className="font-sans text-xl text-white/50 mb-8">Out of stock. This page doesn't exist.</p>
                <a href="/" className="font-heading uppercase tracking-widest text-sm hover:text-brand-blue transition-colors border-b border-brand-blue pb-1">Return to base</a>
              </div>
            </div>
          </Route>
        </Switch>
      </main>

      <Footer />
    </div>
  );
}

