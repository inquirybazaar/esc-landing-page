import Categories from "@/components/Categories";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Product from "@/components/Product";
import About from "@/components/About";
import Certificate from "@/components/Certificate";
import Cards from "@/components/Cards";
import Testimonial from "@/components/Testimonial";
import Footer from "@/components/Footer";
import Popup from "@/components/Popup"
import Form from "@/components/Form"
import Whatsapp from "@/components/Whatsapp"
import AdvertisingMarquee from "@/components/AdvertisingMarquee";


export default function Home() {
  return (
<>
<Whatsapp></Whatsapp>
<Popup></Popup>
<AdvertisingMarquee/>
<Navbar/>
<Hero/>
<Product/>
<Categories/>
<About/>
<Certificate/>
<Cards/>
<Testimonial/>
<Footer/>
</>
  );
}
